-- 詞窮必敗：英日跨服排行榜＋稱號即時更新＋跨服對戰房間（英文版、日文版共用，只要執行一次）
-- 用法：Supabase → SQL Editor → 整份貼上 → Run。可以重複執行，不會刪除或改寫任何玩家資料。
-- 前提：已執行過 supabase-setup-v2.7.sql 和日文版的 supabase-ja-setup.sql。
-- 做的事：
--   1. hero_leaderboard_top()：一支查詢給兩版共用，可選英文版／日文版／全部；不回傳帳號 ID
--   2. 換稱號、外框、頭像、暱稱或進出榜時，發一則「請重新讀取」通知（不含任何玩家資料）
--   3. battle_room_enter_cross()：英日跨服房間，和現有房間分開，舊版前端不受影響
-- 舊的檢視表、資料表權限和 battle_room_enter 都不改。

begin;

-- ---------- 1. 跨服排行查詢 ----------
alter table public.hero_leaderboard add column if not exists frame_key text not null default 'fr0';
alter table public.hero_leaderboard add column if not exists title_key text not null default 'auto';
alter table public.hero_leaderboard_ja add column if not exists frame_key text not null default 'fr0';
alter table public.hero_leaderboard_ja add column if not exists title_key text not null default 'auto';

-- p_lang：en＝英文版、ja＝日文版、all＝全部。
-- 「全部」會把同一個帳號的兩版經驗值加總成一列；暱稱、頭像、稱號用最近更新的那一版（lang 就是那一版）。
-- 自己（is_me）就算排在名單外也會回傳，才能顯示「你是第幾名」。
create or replace function public.hero_leaderboard_top(p_lang text default 'all', p_limit integer default 200)
returns table(place bigint, lang text, nickname text, avatar_key text, frame_key text, title_key text,
              score bigint, score_en bigint, score_ja bigint, is_me boolean)
language sql stable security definer set search_path = ''
as $function$
  with src as (
    select 'en'::text as lang, l.user_id, l.nickname, l.avatar_key, l.frame_key, l.title_key, l.score, l.updated_at
      from public.hero_leaderboard l where p_lang in ('en','all')
    union all
    select 'ja'::text, l.user_id, l.nickname, l.avatar_key, l.frame_key, l.title_key, l.score, l.updated_at
      from public.hero_leaderboard_ja l where p_lang in ('ja','all')
  ), merged as (
    select distinct on (s.user_id) s.user_id, s.lang, s.nickname, s.avatar_key, s.frame_key, s.title_key, s.updated_at,
           (sum(s.score) over w)::bigint as score,
           (coalesce(sum(s.score) filter (where s.lang = 'en') over w, 0))::bigint as score_en,
           (coalesce(sum(s.score) filter (where s.lang = 'ja') over w, 0))::bigint as score_ja
      from src s window w as (partition by s.user_id)
     order by s.user_id, s.updated_at desc, s.lang
  ), ranked as (
    select row_number() over (order by m.score desc, m.updated_at asc, m.user_id) as place, m.* from merged m
  )
  select r.place, r.lang, r.nickname, r.avatar_key, r.frame_key, r.title_key, r.score, r.score_en, r.score_ja,
         coalesce(r.user_id = auth.uid(), false)
    from ranked r
   where r.place <= least(greatest(coalesce(p_limit, 200), 1), 200) or r.user_id = auth.uid()
   order by r.place;
$function$;
revoke all on function public.hero_leaderboard_top(text, integer) from public;
grant execute on function public.hero_leaderboard_top(text, integer) to anon, authenticated;

-- ---------- 2. 稱號即時更新 ----------
-- 以前更新成績時 updated_at 不會變，這裡改由資料庫記錄，「全部」分頁才知道哪一版比較新。
create or replace function public.hero_leaderboard_touch()
returns trigger language plpgsql set search_path = ''
as $function$
begin
  new.updated_at := clock_timestamp();
  return new;
end;
$function$;

-- 只有外觀改變才通知；單純加經驗值不通知（前端每 30 秒讀一次），避免用掉太多 Realtime 額度。
-- 通知失敗也不能影響玩家上傳成績，所以錯誤一律略過。
create or replace function public.hero_leaderboard_notify()
returns trigger language plpgsql security definer set search_path = ''
as $function$
begin
  begin
    perform realtime.send(jsonb_build_object('lang', tg_argv[0]), 'look', 'hero-leaderboard', true);
  exception when others then null;
  end;
  return null;
end;
$function$;
revoke all on function public.hero_leaderboard_notify() from public, anon, authenticated;

do $$
declare t record;
begin
  for t in select * from (values ('hero_leaderboard','en'), ('hero_leaderboard_ja','ja')) v(tbl, lang) loop
    execute format('drop trigger if exists hero_lb_touch on public.%I', t.tbl);
    execute format('create trigger hero_lb_touch before update on public.%I for each row
      when (old.* is distinct from new.*) execute function public.hero_leaderboard_touch()', t.tbl);
    execute format('drop trigger if exists hero_lb_join on public.%I', t.tbl);
    execute format('create trigger hero_lb_join after insert or delete on public.%I for each row
      execute function public.hero_leaderboard_notify(%L)', t.tbl, t.lang);
    execute format('drop trigger if exists hero_lb_look on public.%I', t.tbl);
    execute format('create trigger hero_lb_look after update on public.%I for each row
      when ((old.nickname, old.avatar_key, old.frame_key, old.title_key) is distinct from (new.nickname, new.avatar_key, new.frame_key, new.title_key))
      execute function public.hero_leaderboard_notify(%L)', t.tbl, t.lang);
  end loop;
end $$;

-- 所有人只能「收」這個頻道，不能自己發送。
drop policy if exists "hero leaderboard broadcast read" on realtime.messages;
create policy "hero leaderboard broadcast read" on realtime.messages for select to anon, authenticated
  using (extension = 'broadcast' and (select realtime.topic()) = 'hero-leaderboard');

-- ---------- 3. 英日跨服對戰房間 ----------
-- env 多兩種：x＝跨服、xstg＝跨服測試；host_lang／guest_lang 記錄雙方玩哪一版。
alter table public.battle_rooms add column if not exists host_lang text;
alter table public.battle_rooms add column if not exists guest_lang text;
alter table public.battle_rooms drop constraint if exists battle_rooms_env_chk;
alter table public.battle_rooms add constraint battle_rooms_env_chk check (env in ('pub','stg','ja','jstg','x','xstg'));
alter table public.battle_rooms drop constraint if exists battle_rooms_lang_chk;
alter table public.battle_rooms add constraint battle_rooms_lang_chk check (
  (host_lang is null or host_lang in ('en','ja')) and (guest_lang is null or guest_lang in ('en','ja')));

-- 用法和 battle_room_enter 相同，多傳 p_lang（自己玩哪一版），多回傳 peer_lang（對手玩哪一版，還沒人加入時是 null）。
-- 房間 ID、頻道名稱、battle_room_clock、battle_room_close 都和現有的房間相同，可以直接沿用。
create or replace function public.battle_room_enter_cross(p_room_code text, p_matchmaking boolean, p_lang text, p_stage boolean default false)
returns table(room_id uuid, room_code text, role text, status text, peer_lang text)
language plpgsql security definer set search_path = ''
as $function$
declare
  v_uid uuid := auth.uid();
  v_env text := case when p_stage then 'xstg' else 'x' end;
  v_room public.battle_rooms%rowtype;
  v_code text;
begin
  if v_uid is null then raise exception '需要登入才能進行真人對戰'; end if;
  if p_lang is null or p_lang not in ('en','ja') then raise exception '版本代號錯誤'; end if;
  perform pg_advisory_xact_lock(hashtext('hero-english:battle-room-enter'));

  -- 重新整理或短暫斷線：回到自己還沒結束的房間
  select * into v_room from public.battle_rooms r
   where (r.host_id = v_uid or r.guest_id = v_uid) and r.env = v_env
     and r.status in ('waiting','playing') and r.expires_at > now()
   order by r.created_at desc limit 1 for update;
  if found then
    return query select v_room.room_id, v_room.room_code, case when v_room.host_id = v_uid then 'host' else 'guest' end, v_room.status,
      case when v_room.host_id = v_uid then v_room.guest_lang else v_room.host_lang end;
    return;
  end if;

  if p_matchmaking then
    -- 隨機配對：先找玩另一版的人，沒有才配同一版
    select * into v_room from public.battle_rooms r
     where r.status = 'waiting' and r.guest_id is null and r.host_id <> v_uid and r.env = v_env and r.expires_at > now()
     order by (r.host_lang is distinct from p_lang) desc, r.created_at asc limit 1 for update;
  else
    v_code := upper(regexp_replace(upper(coalesce(p_room_code, '')), '[^A-Z0-9]', '', 'g'));
    if length(v_code) < 4 or length(v_code) > 8 then raise exception '房間代碼格式錯誤'; end if;
    select * into v_room from public.battle_rooms r where r.room_code = v_code and r.expires_at > now() for update;
    if found then
      if v_room.env <> v_env then raise exception '這個房間代碼已經有人使用，請換一組'; end if;
      if v_room.host_id = v_uid then raise exception '這是你建立的房間，請等待同學加入'; end if;
      if v_room.status <> 'waiting' or v_room.guest_id is not null then raise exception '房間已滿或已結束'; end if;
    end if;
  end if;

  if v_room.room_id is not null then
    update public.battle_rooms b set guest_id = v_uid, guest_lang = p_lang, status = 'playing', expires_at = now() + interval '2 hours'
     where b.room_id = v_room.room_id returning * into v_room;
    return query select v_room.room_id, v_room.room_code, 'guest'::text, v_room.status, v_room.host_lang;
    return;
  end if;

  if p_matchmaking then
    loop
      v_code := upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8));
      exit when not exists (select 1 from public.battle_rooms r where r.room_code = v_code);
    end loop;
  else
    delete from public.battle_rooms r where r.room_code = v_code and r.expires_at <= now();  -- 回收過期代碼，和現有做法相同
  end if;
  insert into public.battle_rooms(room_code, host_id, status, expires_at, env, host_lang)
   values (v_code, v_uid, 'waiting', now() + interval '2 minutes', v_env, p_lang) returning * into v_room;
  return query select v_room.room_id, v_room.room_code, 'host'::text, v_room.status, null::text;
end;
$function$;
revoke all on function public.battle_room_enter_cross(text, boolean, text, boolean) from public, anon;
grant execute on function public.battle_room_enter_cross(text, boolean, text, boolean) to authenticated;

commit;

-- 檢查：select place, lang, nickname, title_key, score, score_en, score_ja from public.hero_leaderboard_top('all', 10);
