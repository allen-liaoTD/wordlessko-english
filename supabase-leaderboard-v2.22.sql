-- 詞窮必敗 v2.22 增量 SQL：世界排行顯示頭像外框與稱號
-- 用法：Supabase → SQL Editor → 整份貼上 → Run。可以重複執行。
-- 只多存兩個「造型代號」（例如 fr3、vocab_2），不存任何個人資料。
alter table public.hero_leaderboard add column if not exists frame_key text not null default 'fr0';
alter table public.hero_leaderboard add column if not exists title_key text not null default 'auto';
alter table public.hero_leaderboard drop constraint if exists hero_leaderboard_frame_key_chk;
alter table public.hero_leaderboard add constraint hero_leaderboard_frame_key_chk check (frame_key ~ '^fr[0-9]{1,2}$');
alter table public.hero_leaderboard drop constraint if exists hero_leaderboard_title_key_chk;
alter table public.hero_leaderboard add constraint hero_leaderboard_title_key_chk check (title_key ~ '^(auto|t[0-9]{1,2}|[a-z]{2,12}_[0-9]{1,2})$');
-- 公開檢視表多兩欄（加在最後，舊前端照常可用）
create or replace view public.hero_leaderboard_public with (security_barrier = true) as
  select nickname, avatar_key, score, frame_key, title_key from public.hero_leaderboard;
revoke all on public.hero_leaderboard_public from public, anon, authenticated;
grant select on public.hero_leaderboard_public to anon, authenticated;
