# 單字問題回報（word-report.js）
- 玩家按紅色三角形回報，只有自己不會再抽到這個字（存在 `st.rpSkip`，單字本可以恢復）；其他玩家不受影響。
- 回報寫進 Supabase `word_reports`，作者在 `admin.html` →「修改單字」按「修改並結案」「全服下架」或「不處理，結案」。
- 上線前要在 Supabase SQL Editor 執行 `supabase-word-reports.sql`（英、日共用，整個專案執行一次就好）。還沒執行時玩家仍可略過單字，回報會先排隊在手機裡。
- 畫面預覽：`word-report-preview.html`（示範資料，不連雲端）。
