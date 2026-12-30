-- 詞窮必敗：作者專用「決策收件匣」（admin.html 分頁）。整個專案執行一次，可重複執行。
-- 執行位置：Supabase → SQL Editor，整份貼上按 Run。需要先跑過 supabase-admin.sql（public.admins）。
-- 只有「擁有者」能讀寫：第一次執行時，把 public.admins 裡最早加入的那個帳號記成擁有者。
-- 一般玩家、匿名訪客、之後新增的其他管理員都讀不到。
-- 這個檔案不含任何題目內容（repo 是公開的），題目在後台貼上匯入。
begin;

create table if not exists public.ai_decision_owner (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.ai_decision_owner enable row level security;   -- 沒有任何 policy：前端讀不到、改不了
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

create table if not exists public.ai_decisions (
  id         text primary key check (char_length(id) between 1 and 60),
  agent      text not null default '' check (char_length(agent) <= 10),
  qdate      date,
  title      text not null check (char_length(title) between 1 and 200),
  note       text not null default '' check (char_length(note) <= 1000),
  options    jsonb not null check (jsonb_typeof(options) = 'array'),
  status     text not null default 'open' check (status in ('open','decided')),
  choice     text check (char_length(choice) <= 20),
  comment    text not null default '' check (char_length(comment) <= 1000),
  decided_by text not null default '',
  updated_at timestamptz not null default now()
);
alter table public.ai_decisions enable row level security;
revoke all on public.ai_decisions from anon, authenticated;
grant select, insert, update, delete on public.ai_decisions to authenticated;
drop policy if exists "decisions owner only" on public.ai_decisions;
create policy "decisions owner only" on public.ai_decisions for all to authenticated
  using (public.is_decision_owner()) with check (public.is_decision_owner());

commit;

-- 確認擁有者是你的帳號（應該只有一列、是你的 Email）：
select u.email as 決策收件匣擁有者 from public.ai_decision_owner o join auth.users u on u.id = o.user_id;
-- 如果不是你，改成你的帳號：
--   delete from public.ai_decision_owner;
--   insert into public.ai_decision_owner select id from auth.users where email = '你的Email';
