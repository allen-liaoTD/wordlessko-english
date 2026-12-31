-- 詞窮必敗：作者專用「影片庫」（admin.html 分頁）。整個專案執行一次，可重複執行。
-- 執行位置：Supabase → SQL Editor，整份貼上按 Run。需要先跑過 supabase-admin.sql（public.admins）。
-- 只有「擁有者」能讀寫（和決策收件匣同一套）；沒跑過 supabase-decision-inbox.sql 也可以直接跑這份。
-- 這個檔案不含任何影片內容（repo 是公開的），內容在後台貼上 videos.json 匯入。
begin;

create table if not exists public.ai_decision_owner (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.ai_decision_owner enable row level security;
revoke all on public.ai_decision_owner from anon, authenticated;
insert into public.ai_decision_owner (user_id)
  select user_id from public.admins
  where not exists (select 1 from public.ai_decision_owner)
  order by created_at limit 1;

create or replace function public.is_decision_owner()
returns boolean language sql stable security definer set search_path = public, pg_temp
as $$ select exists (select 1 from public.ai_decision_owner where user_id = auth.uid()) $$;
revoke all on function public.is_decision_owner() from public, anon;
grant execute on function public.is_decision_owner() to authenticated;

create table if not exists public.content_videos (
  id             text primary key check (char_length(id) between 1 and 40),
  -- 以下由 videos.json 匯入
  title          text not null check (char_length(title) between 1 and 200),
  lang           text not null default '' check (char_length(lang) <= 8),
  publish_date   date,
  video_url      text not null default '' check (char_length(video_url) <= 600),
  cover_url      text not null default '' check (char_length(cover_url) <= 600),
  reels_caption  text not null default '' check (char_length(reels_caption) <= 4000),
  story_text     text not null default '' check (char_length(story_text) <= 2000),
  threads_post   text not null default '' check (char_length(threads_post) <= 2000),
  g_light        text not null default '' check (g_light in ('','green','yellow','red')),
  g_note         text not null default '' check (char_length(g_note) <= 2000),
  -- 以下只在後台填，匯入不會蓋掉
  status         text not null default 'pending' check (status in ('pending','reviewed','published')),
  my_note        text not null default '' check (char_length(my_note) <= 2000),
  views          integer check (views >= 0),
  avg_watch_sec  numeric(7,1) check (avg_watch_sec >= 0),
  profile_visits integer check (profile_visits >= 0),
  link_clicks    integer check (link_clicks >= 0),
  updated_at     timestamptz not null default now()
);
alter table public.content_videos enable row level security;
revoke all on public.content_videos from anon, authenticated;
grant select, insert, update, delete on public.content_videos to authenticated;
drop policy if exists "videos owner only" on public.content_videos;
create policy "videos owner only" on public.content_videos for all to authenticated
  using (public.is_decision_owner()) with check (public.is_decision_owner());

commit;

-- 確認擁有者是你的帳號：
select u.email as 影片庫擁有者 from public.ai_decision_owner o join auth.users u on u.id = o.user_id;
