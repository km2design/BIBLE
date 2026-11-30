-- Rewrite sample-cycled duplicate days (26–30) with unique deeper stories.
-- Root cause: old getSampleStoryForDate used epoch-day % 8, colliding every 8 days.

update daily_stories
set payload = '{"date":"2026-11-26","characterId":"mochi","title":"對齊先至郁","story":"小悠開通宵改報告，鬧鐘一響又滑走。Mochi 拍枱：「你唔係懶，係方向散咗。」Oreo 拎出紙筆：「寫三件今日真正重要嘅，其餘踢出隊。」茶記窗外巴士飛過，小悠劃掉八成待辦——原來忙碌唔等於忠心；對齊了主，先有力氣郁。","verseRef":"馬太福音 6:33","verse":"你們要先求他的國和他的義，這些東西都要加給你們了。","wisdomKind":"勸戒","wisdom":"日程塞滿唔等於活得準；先求對齊，其餘先有位置。","devotionTitle":"今日三件真事","devotion":"若只能做三件「同神國有關」嘅事，你會揀邊三件？其餘可唔可以放低？","prayer":"主啊，校正我嘅優先次序，叫我唔好用忙去逃避祢。阿們。","sample":false}'::jsonb,
    image_mime = null,
    image_bytes = null
where story_date = '2026-11-26'::date;

update daily_stories
set payload = '{"date":"2026-11-27","characterId":"oreo","title":"多一碗都得","story":"街市尾聲，檔主將剩餘菜葉裝袋想掉。Oreo 眼定定：「呢啲仲可煮。」小悠同檔主傾兩句，最終平價帶走。返屋企煮成湯，Mochi 講：「施比受更有福，唔係口號；係睇見有人缺，就伸手。」原來慷慨有時只係多一碗嘅距離。","verseRef":"使徒行傳 20:35","verse":"我凡事給你們作榜樣，叫你們知道應當這樣勞苦，扶助軟弱的人，又當記念主耶穌的話，說：施比受更為有福。","wisdomKind":"鼓勵","wisdom":"慷慨唔一定係巨款；係喺你有餘嘅位，願意鬆手。","devotionTitle":"今日鬆一隻手","devotion":"你今日有餘嘅係時間、食物、定一句鼓勵？可以鬆畀邊個？","prayer":"主啊，開我眼睇見有需要嘅人，亦俾我樂意施出。阿們。","sample":false}'::jsonb,
    image_mime = null,
    image_bytes = null
where story_date = '2026-11-27'::date;

update daily_stories
set payload = '{"date":"2026-11-28","characterId":"siuyau","title":"唔好急住贏","story":"宿舍辯論賽，小悠想一句 KO 對方。耶穌嘅話忽然入腦——溫柔嘅人有福了。佢改口問：「可唔可以先講你最在意嘅一點？」對手愣住，氣氛轉軟。Oreo 事後講：「贏咗場，輸咗人，好蝕。」原來溫柔唔係弱；係拒絕用勝利去踩人。","verseRef":"馬太福音 5:5","verse":"溫柔的人有福了！因為他們必承受地土。","wisdomKind":"提醒","wisdom":"急住贏嘅人，往往最先失去同行者。","devotionTitle":"溫柔一次","devotion":"今日有冇一場「對話」你想贏多過想明白對方？可唔可以改問一句？","prayer":"主啊，教我溫柔，叫我唔好用道理去傷人。阿們。","sample":false}'::jsonb,
    image_mime = null,
    image_bytes = null
where story_date = '2026-11-28'::date;

update daily_stories
set payload = '{"date":"2026-11-29","characterId":"mochi","title":"帳未清之前","story":"茶記找續出錯，小悠多收咗二十蚊。想當冇事，Mochi 卻拍住銀包：「未清嘅帳會跟住你走。」佢返去還錢，老闆愣住鞠躬。Oreo 細聲講：「義人的路，好像黎明的光。」原來微小誠實，先照見心入面有冇陰位。","verseRef":"箴言 4:18","verse":"但義人的路好像黎明的光，越照越明，直到日午。","wisdomKind":"警告","wisdom":"細嘅不義會偷光；誠實先令路越行越明。","devotionTitle":"清一筆帳","devotion":"有冇一句謊、一筆小數、一個藉口今日可以清？","prayer":"主啊，光照我隱密處，賜我勇氣行喺光中。阿們。","sample":false}'::jsonb,
    image_mime = null,
    image_bytes = null
where story_date = '2026-11-29'::date;

update daily_stories
set payload = '{"date":"2026-11-30","characterId":"oreo","title":"等車嗰陣","story":"巴士又誤點，月台人人刷手機。小悠焦慮刷新到手指熱。Oreo 拉佢企定：「你等車，定車等你發脾氣？」Mochi 補：「忍耐唔係無事發生；係信有人喺掌舵。」車終於到，三人上車——原來等候本身，都可以係敬拜嘅操練。","verseRef":"詩篇 27:14","verse":"要等候耶和華！當壯膽，堅固你的心！我再說，要等候耶和華！","wisdomKind":"安慰","wisdom":"等候唔係空白；係心學識交控制權。","devotionTitle":"壯膽等候","devotion":"今日邊件事令你最難等？你可唔可以喺等候裡對神講一句真話？","prayer":"主啊，堅固我心，教我喺延誤裡仍然信靠祢。阿們。","sample":false}'::jsonb,
    image_mime = null,
    image_bytes = null
where story_date = '2026-11-30'::date;
