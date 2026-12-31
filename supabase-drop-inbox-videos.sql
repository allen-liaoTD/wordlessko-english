-- 【可跑可不跑】刪掉舊的「決策收件匣」和「影片庫」資料表。跑了之後表裡的資料會永久消失，無法復原。
-- 後台的兩個分頁已經移除，不跑這份也不影響任何功能。
-- 只刪這兩張表；擁有者設定（ai_decision_owner、is_decision_owner）日文版「作者審查」還在用，不可以刪。
drop table if exists public.ai_decisions;
drop table if exists public.content_videos;
