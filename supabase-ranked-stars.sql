-- 詞窮必敗：排位積分排行＋集星排行（英文版、日文版共用，只要執行一次）
-- 用法：Supabase（專案 rhlgufsaeymadzdczmns）→ SQL Editor → 整份貼上 → Run。可以重複執行。
-- 前提：已執行 supabase-setup-v2.7.sql、日文版的 supabase-ja-setup.sql。
-- 只做兩件事：
--   1. 兩張排行榜資料表各加 3 個欄位：rank_pts（排位積分，沒打過是空的）、rank_season（這個積分是哪一季的）、total_stars（闖關總星數）
--   2. 新增 1 支查詢函式 hero_leaderboard_board()；排位只列本季的積分，換季後自動重新開始，不用再執行 SQL
-- 不改、不刪現有資料、權限和函式。每個人仍然只能寫自己那一筆（沿用原本的 RLS）。
-- 限制：分數由玩家的瀏覽器上傳，沒有伺服器裁判，和原本的經驗值排行一樣，不要拿來發實體獎品。

begin;

-- 外框、稱號欄位：以前的 SQL 已經加過就會自動略過
alter table public.hero_leaderboard    add column if not exists frame_key text not null default 'fr0';
alter table public.hero_leaderboard    add column if not exists title_key text not null default 'auto';
alter table public.hero_leaderboard_ja add column if not exists frame_key text not null default 'fr0';
alter table public.hero_leaderboard_ja add column if not exists title_key text not null default 'auto';

alter table public.hero_leaderboard    add column if not exists rank_pts integer;
alter table public.hero_leaderboard    add column if not exists rank_season integer;
alter table public.hero_leaderboard    add column if not exists total_stars integer not null default 0;
alter table public.hero_leaderboard_ja add column if not exists rank_pts integer;
alter table public.hero_leaderboard_ja add column if not exists rank_season integer;
alter table public.hero_leaderboard_ja add column if not exists total_stars integer not null default 0;

alter table public.hero_leaderboard    drop constraint if exists hero_leaderboard_ranked_chk;
alter table public.hero_leaderboard    add  constraint hero_leaderboard_ranked_chk
  check ((rank_pts is null or rank_pts between 1000 and 99999) and total_stars between 0 and 99999
    and (rank_season is null or rank_season between 202702 and 299912));
alter table public.hero_leaderboard_ja drop constraint if exists hero_leaderboard_ja_ranked_chk;
alter table public.hero_leaderboard_ja add  constraint hero_leaderboard_ja_ranked_chk
  check ((rank_pts is null or rank_pts between 1000 and 99999) and total_stars between 0 and 99999
    and (rank_season is null or rank_season between 202702 and 299912));

-- p_kind：stars＝集星、rank＝排位；p_lang：en／ja／all。
-- 「全部」：集星把同一個帳號的兩版加總；排位兩版分開計分，取比較高的那一版。
-- 賽季：兩個月一季，偶數月最後一天（台灣時間）結束，代號＝結束的年月；第一季是 202702。
-- honor：這位玩家在自己那一版「3000 分以上」的第幾名（前 10 天神、前 100 榮耀），不到 3000 分是 null。
-- 自己（is_me）排在名單外也會回傳。不回傳帳號 ID。
create or replace function public.hero_leaderboard_board(p_kind text, p_lang text default 'all', p_limit integer default 200)
returns table(place bigint, lang text, nickname text, avatar_key text, frame_key text, title_key text,
              score bigint, value bigint, value_en bigint, value_ja bigint, honor bigint, is_me boolean)
language sql stable security definer set search_path = ''
as $function$
  with cur as (
    select greatest(202702, (extract(year from t.d) * 100 + extract(month from t.d) + mod(extract(month from t.d), 2))::integer) as s
      from (select now() at time zone 'Asia/Taipei' as d) t
  ), src as (
    select 'en'::text as lang, l.user_id, l.nickname, l.avatar_key, l.frame_key, l.title_key, l.score::bigint as score, l.updated_at,
           (case when p_kind = 'rank' then case when l.rank_season = (select s from cur) then l.rank_pts end else nullif(l.total_stars, 0) end)::bigint as v
      from public.hero_leaderboard l where p_lang in ('en','all') and p_kind in ('rank','stars')
    union all
    select 'ja'::text, l.user_id, l.nickname, l.avatar_key, l.frame_key, l.title_key, l.score::bigint, l.updated_at,
           (case when p_kind = 'rank' then case when l.rank_season = (select s from cur) then l.rank_pts end else nullif(l.total_stars, 0) end)::bigint
      from public.hero_leaderboard_ja l where p_lang in ('ja','all') and p_kind in ('rank','stars')
  ), named as (
    select s.*, case when p_kind = 'rank' and s.v >= 3000
                     then row_number() over (partition by s.lang order by s.v desc, s.score desc, s.user_id) end as honor
      from src s where s.v is not null
  ), merged as (
    select distinct on (n.user_id) n.user_id, n.lang, n.nickname, n.avatar_key, n.frame_key, n.title_key, n.honor,
           (sum(n.score) over w)::bigint as score,
           (case when p_kind = 'rank' then max(n.v) over w else sum(n.v) over w end)::bigint as v,
           (sum(n.v) filter (where n.lang = 'en') over w)::bigint as v_en,
           (sum(n.v) filter (where n.lang = 'ja') over w)::bigint as v_ja
      from named n window w as (partition by n.user_id)
     order by n.user_id, (case when p_kind = 'rank' then n.v end) desc nulls last, n.updated_at desc, n.lang
  ), ranked as (
    select row_number() over (order by m.v desc, m.score desc, m.user_id) as place, m.* from merged m
  )
  select r.place, r.lang, r.nickname, r.avatar_key, r.frame_key, r.title_key, r.score, r.v,
         coalesce(r.v_en, 0), coalesce(r.v_ja, 0), r.honor, coalesce(r.user_id = auth.uid(), false)
    from ranked r
   where r.place <= least(greatest(coalesce(p_limit, 200), 1), 200) or r.user_id = auth.uid()
   order by r.place;
$function$;
revoke all on function public.hero_leaderboard_board(text, text, integer) from public;
grant execute on function public.hero_leaderboard_board(text, text, integer) to anon, authenticated;

commit;

-- 讓網頁馬上認得新欄位和新函式
notify pgrst, 'reload schema';

-- 檢查（可以不用跑）：select * from public.hero_leaderboard_board('rank', 'all', 20);
