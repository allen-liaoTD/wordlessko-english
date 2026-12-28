-- 詞窮必敗：讓沒登入的訪客也能上世界排行榜（英文版、日文版共用，整個專案執行一次；可重複執行）
-- 還要到 Authentication → Sign In / Providers 打開「Allow anonymous sign-ins」，兩件事都做了才會生效。
-- 只放行排行榜兩張表；雲端存檔、好友送禮、角色勝率仍然擋訪客。
-- 想改回來：重新執行 supabase-guest-battle.sql。
begin;
drop trigger if exists block_anonymous_write on public.hero_leaderboard;
drop trigger if exists block_anonymous_write on public.hero_leaderboard_ja;
commit;

-- 想看有多少訪客玩過（英文版；日文版把表名改成 hero_leaderboard_ja）：
-- select l.nickname, l.score, l.updated_at from public.hero_leaderboard l
--   join auth.users u on u.id = l.user_id where u.is_anonymous order by l.updated_at desc;
