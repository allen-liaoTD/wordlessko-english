-- 詞窮必敗：角色勝率與克制統計（英文版、日文版共用，只要執行一次）
-- 用法：Supabase（專案 rhlgufsaeymadzdczmns）→ SQL Editor → 整份貼上 → Run。可重複執行，不會清掉已累積的統計。
-- 前提：已執行 supabase-setup-v2.7.sql（battle_rooms 要有 env 欄位）。
-- 只新增 3 張表和 1 支函式，不讀也不改玩家存檔、排行榜和房間資料。
--
-- 每場結束時把 +1 直接加進聚合表，查詢只讀幾百列，不用掃對戰紀錄。
--   真人（pvp）：由房間資料確認是參賽者，每個房間只算一次，並同時寫入雙方的勝與敗。
--   AI（ai）   ：只記玩家這一方；要登入，每人至少隔 15 秒、每天最多 200 場。
-- 限制：勝負是由玩家的瀏覽器回報（遊戲本來就沒有伺服器裁判），只適合當參考，不要拿來發獎勵。

begin;

-- ---------- 1. 聚合表（公開可讀，前端不能直接寫） ----------
create table if not exists public.hero_matchup_stats (
  edition    text   not null check (edition in ('en','ja')),   -- 英文版 / 日文版分開累積
  mode       text   not null check (mode in ('pvp','ai')),     -- 真人 / AI
  hero_id    text   not null check (hero_id ~ '^h[0-9]{1,2}$'),
  opp_id     text   not null check (opp_id ~ '^h[0-9]{1,2}$'),
  wins       bigint not null default 0,
  games      bigint not null default 0,
  updated_at timestamptz not null default now(),
  primary key (edition, mode, hero_id, opp_id),
  check (wins >= 0 and wins <= games)
);
alter table public.hero_matchup_stats enable row level security;
revoke all on public.hero_matchup_stats from public, anon, authenticated;
grant select on public.hero_matchup_stats to anon, authenticated;
drop policy if exists "hero stats read" on public.hero_matchup_stats;
create policy "hero stats read" on public.hero_matchup_stats for select to anon, authenticated using (true);

-- ---------- 2. 防重複用的內部表（前端完全讀不到） ----------
create table if not exists public.hero_stat_rooms (
  room_id    uuid primary key,
  counted_at timestamptz not null default now()
);
alter table public.hero_stat_rooms enable row level security;
revoke all on public.hero_stat_rooms from public, anon, authenticated;

create table if not exists public.hero_stat_guard (
  user_id uuid primary key references auth.users(id) on delete cascade,
  last_at timestamptz not null,
  day     date not null,
  n       integer not null
);
alter table public.hero_stat_guard enable row level security;
revoke all on public.hero_stat_guard from public, anon, authenticated;

-- ---------- 3. 更新用 RPC：回傳 true = 有計入，false = 略過（重複、太頻繁、測試版） ----------
-- 真人：p_room_id 填房間 id（版本由房間的 env 判斷）；AI：p_room_id 留空，用 p_edition 指定版本
create or replace function public.hero_stat_report(
  p_hero text, p_opp text, p_win boolean, p_room_id uuid default null, p_edition text default 'en'
) returns boolean
language plpgsql security definer set search_path = ''
as $function$
declare
  v_uid     uuid := auth.uid();
  v_env     text;
  v_edition text;
  v_mode    text;
  v_today   date := (now() at time zone 'Asia/Taipei')::date;
  v_n       integer;
begin
  if v_uid is null then raise exception '需要登入才會計入統計' using errcode = '42501'; end if;
  if p_win is null or p_hero is null or p_opp is null
     or p_hero !~ '^h[0-9]{1,2}$' or p_opp !~ '^h[0-9]{1,2}$' then
    raise exception '統計資料格式錯誤';
  end if;

  if p_room_id is not null then
    -- 真人：一定要是這個房間的參賽者，而且房間真的有兩個人、開了超過 10 秒
    select r.env into v_env from public.battle_rooms r
     where r.room_id = p_room_id and (r.host_id = v_uid or r.guest_id = v_uid)
       and r.host_id is not null and r.guest_id is not null
       and r.status in ('playing','finished')
       and r.created_at between now() - interval '3 hours' and now() - interval '10 seconds';
    if not found then return false; end if;
    v_edition := case v_env when 'pub' then 'en' when 'ja' then 'ja' end;
    if v_edition is null then return false; end if;             -- 測試版房間不計
    insert into public.hero_stat_rooms(room_id) values (p_room_id) on conflict do nothing;
    if not found then return false; end if;                     -- 另一方已經回報過
    delete from public.hero_stat_rooms where counted_at < now() - interval '1 day';
    v_mode := 'pvp';
  else
    if p_edition is null or p_edition not in ('en','ja') then raise exception '版本代號錯誤'; end if;
    insert into public.hero_stat_guard as g (user_id, last_at, day, n) values (v_uid, now(), v_today, 1)
    on conflict (user_id) do update
       set last_at = now(), day = v_today, n = case when g.day = v_today then g.n + 1 else 1 end
     where g.last_at < now() - interval '15 seconds' and (g.day <> v_today or g.n < 200)
    returning g.n into v_n;
    if v_n is null then return false; end if;
    v_edition := p_edition;
    v_mode := 'ai';
  end if;

  -- 真人寫兩列（我方、對方）；同角色對打時合併成一列（2 次出場、1 勝）
  insert into public.hero_matchup_stats as s (edition, mode, hero_id, opp_id, wins, games)
  select v_edition, v_mode, x.h, x.o, sum(x.w), count(*)
    from (select p_hero as h, p_opp as o, p_win::int as w
          union all
          select p_opp, p_hero, (not p_win)::int where v_mode = 'pvp') x
   group by x.h, x.o
   order by x.h, x.o                                            -- 固定順序，避免同時寫入時互鎖
  on conflict (edition, mode, hero_id, opp_id) do update
     set wins = s.wins + excluded.wins, games = s.games + excluded.games, updated_at = now();
  return true;
end;
$function$;
revoke all on function public.hero_stat_report(text, text, boolean, uuid, text) from public, anon;
grant execute on function public.hero_stat_report(text, text, boolean, uuid, text) to authenticated;

commit;

-- 檢查：select * from public.hero_matchup_stats order by games desc limit 20;
-- 改版平衡後想從頭累積（會清掉統計，不影響玩家資料）：truncate public.hero_matchup_stats;
