export type WisdomKind =
  | '反思'
  | '名言'
  | '提醒'
  | '警告'
  | '勸戒'
  | '鼓勵'
  | '安慰'
  | '同理'

export type DailyStory = {
  date: string
  characterId: string
  title: string
  story: string
  verseRef: string
  verse: string
  wisdomKind: WisdomKind
  wisdom: string
  devotionTitle: string
  devotion: string
  prayer: string
  sample?: boolean
  /** Public URL for the day's illustration (generated or default hero). */
  imageUrl?: string
}

/**
 * Fallback sample pool. Indexed by days since DAILY_ARCHIVE_START (not epoch),
 * so we never collide every 8 calendar days the way the old epoch-modulo did.
 * Keep titles unique within this pool.
 */
const pool: Omit<DailyStory, 'date'>[] = [
  {
    characterId: 'siuyau',
    title: '小燈未熄',
    story:
      '茶記啲螢光燈忽明忽暗，林小悠同 Oreo 坐喺卡位等餐。Oreo 嘟嘴：「黯到連菠蘿油都睇唔清。」小悠望住窗邊那盞細燈，笑：「有陣時唔使做太陽，穩陣啲照住眼前呢枱都得。」Mochi 突然探頭：「咁你快啲照住帳單啦，阿 O 又想加多杯奶茶。」三人笑完，燈光又穩返——原來靠近，先見到光。',
    verseRef: '馬太福音 5:16',
    verse: '你們的光也當這樣照在人前，叫他們看見你們的好行為，便將榮耀歸給你們在天上的父。',
    wisdomKind: '鼓勵',
    wisdom: '唔使成日做最光嗰個；穩陣照住身邊一個人，已經好掂。',
    devotionTitle: '照住眼前一步',
    devotion: '今日你覺得自己「唔夠光」嗎？與其同人比較，不如問：我可唔可以真誠行好呢一步？',
    prayer: '主啊，幫我喺細位都揀發光，唔好因為比較熄燈。阿們。',
  },
  {
    characterId: 'oreo',
    title: '停一停都得',
    story:
      '港鐵尾班車前，小悠手機待辦清單長到 Oreo 都睇到眼冤。阿 O 搶過電話：「做人唔係咁急得嘅。」佢拉住小悠坐低飲口水，Mochi 補槍：「安息唔係懶，係交返畀真正有權嗰位。」清單合埋，世界竟然冇冧。三人先發現：原來喘一口氣，都係信靠。',
    verseRef: '馬太福音 11:28',
    verse: '凡勞苦擔重擔的人可以到我這裡來，我就使你們得安息。',
    wisdomKind: '安慰',
    wisdom: '休息唔係棄薄；係俾心返去對齊嗰位愛你嘅主。',
    devotionTitle: '重擔可以放低',
    devotion: '寫低兩件壓到你透唔到氣嘅事。邊一件可以今日交畀神，聽日先再執？',
    prayer: '主啊，教我誠實放低，亦有勇氣喺你裡面安息。阿們。',
  },
  {
    characterId: 'mochi',
    title: '路長過預期',
    story:
      '三人行山，小悠以為十分鐘到頂，結果踩入泥涌。想轉身時，Mochi 指住泥上面啲腳印：「有人早過你行過，仲繼續行。」Oreo 抹鞋：「咁我都行啦，唔好留低『肥仔投降』嘅腳印。」笑完繼續上——原來最怕嘅唔係路長，係以為自己一定要一個人走。',
    verseRef: '希伯來書 12:1',
    verse:
      '我們既有這許多的見證人，如同雲彩圍著我們，就當放下各樣的重擔，脫去容易纏累我們的罪，存心忍耐，奔那擺在我們前頭的路程。',
    wisdomKind: '勸戒',
    wisdom: '長路唔驚；驚嘅係以為自己一定要孤軍作戰。',
    devotionTitle: '同雲彩一齊行',
    devotion: '想起一個曾經托過你一把嘅人。今日你可以做邊個嘅腳印？',
    prayer: '主啊，賜我忍耐同同伴，跑完今日呢一段就得。阿們。',
  },
  {
    characterId: 'siuyau',
    title: '小心腳下',
    story:
      '天橋口人擠人，小悠差點踩空。Oreo 扯住佢：「你心散咗啦。」Mochi 毒舌：「成日刷短片，腳同心一齊飄。」三人停低睇箴言卡——原來外面風浪大，最危係心入面嗰條幼裂縫。小悠收起手機：「今日我行慢啲。」提醒唔一定受歡迎，但可以救人一跤。',
    verseRef: '箴言 4:23',
    verse: '你要保守你心，勝過保守一切，因為一生的果效是由心發出。',
    wisdomKind: '警告',
    wisdom: '忽略心入面啲細裂縫，往往比外面大風浪仲危險。',
    devotionTitle: '守住你嘅心',
    devotion: '今日有邊種情緒、慾望或者習慣喺度偷步擴張？點名佢，求神守住。',
    prayer: '主啊，開我眼睇見盲點，亦俾我勇氣及時返轉頭。阿們。',
  },
  {
    characterId: 'mochi',
    title: '先坐下聽',
    story:
      '茶記裡，小悠見到同學眼紅紅。本來想即刻教人做人，Mochi 卻推過杯凍檸茶：「你收聲，先俾位。」Oreo 默默遞紙巾。後來同學講：「多謝你哋冇急住修我。」原來同理有時比正確答案更先需要——聽住，已經係醫治嘅開始。',
    verseRef: '羅馬書 12:15',
    verse: '與喜樂的人要同樂；與哀哭的人要同哭。',
    wisdomKind: '同理',
    wisdom: '陪伴唔使急住解決；俾對方感覺被看見，已經係起步。',
    devotionTitle: '一齊喊嘅勇氣',
    devotion: '今日你可唔可以俾人十分鐘，唔打斷、唔急住下結論？',
    prayer: '主啊，令我心軟，識同人一齊笑亦一齊喊。阿們。',
  },
  {
    characterId: 'oreo',
    title: '一句夠用',
    story:
      '茶記卡位擺滿励志貼紙，Oreo 想全貼上牆。Mochi 撕走九成：「一句真話，好過十句靚空話。」小悠將剩低嗰句貼喺餐牌旁，問自己：我講嘢係建立人，定只係想自己好醒？連老闆都點頭——原來餐牌都可以提醒人收口。',
    verseRef: '箴言 16:24',
    verse: '良言如同蜂房，使心覺甘甜，使骨得醫治。',
    wisdomKind: '名言',
    wisdom: '良言係甜，亦有力——可以醫人，亦可以指路。',
    devotionTitle: '今日講一句真',
    devotion: '寫低一句你想對人講嘅鼓勵。若合適，就認真講出口。',
    prayer: '主啊，守我口，叫我講得出建立人嘅話。阿們。',
  },
  {
    characterId: 'siuyau',
    title: '失敗以後',
    story:
      '小悠整手作搞砸，碎片散滿枱，差點掃埋垃圾桶。Oreo 眼濕濕：「唔好棄咁快。」Mochi 酸：「你棄賽先真正完。」佢哋一齊執返碎片重來，成品歪歪斜斜，但三人笑得真實——跌倒唔係結局；唔肯再企先係。',
    verseRef: '以賽亞書 40:31',
    verse:
      '但那等候耶和華的必從新得力。他們必如鷹展翅上騰；他們奔跑卻不困倦，行走卻不疲乏。',
    wisdomKind: '提醒',
    wisdom: '重新開始唔丟臉；拒絕成長先會原地踏步。',
    devotionTitle: '從新得力',
    devotion: '指出一件你想放棄嘅事。若神仲請你行一步，嗰步係咩？',
    prayer: '主啊，俾我重新開始嘅勇氣，亦俾我等候你嘅耐心。阿們。',
  },
  {
    characterId: 'siuyau',
    title: '不必假裝強壯',
    story:
      '小組裡人人都好掂，小悠笑到臉肌痛，返到茶記先塌低。Oreo 靠住佢：「你其實撐唔住啦。」Mochi 少有溫柔：「互相擔當唔係弱。」小悠終於對朋友講：「我好攰。」當晚睡得沉——原來脆弱唔係缺陷；拒絕求助，先會變孤島。',
    verseRef: '加拉太書 6:2',
    verse: '你們各人的重擔要互相擔當，如此，就完全了基督的律法。',
    wisdomKind: '反思',
    wisdom: '脆弱唔係缺陷；拒絕求助，先會令重擔變孤島。',
    devotionTitle: '俾人幫你一把',
    devotion: '你有冇一個可以講真話嘅人？若冇，今日求神為你預備。',
    prayer: '主啊，教我放低偽裝，亦賜我可以互相擔當嘅同伴。阿們。',
  },
  // —— extended unique pool (avoids 8-day wrap) ——
  {
    characterId: 'mochi',
    title: '對齊先至郁',
    story:
      '小悠開通宵改報告，鬧鐘一響又滑走。Mochi 拍枱：「你唔係懶，係方向散咗。」Oreo 拎出紙筆：「寫三件今日真正重要嘅，其餘踢出隊。」茶記窗外巴士飛過，小悠劃掉八成待辦——原來忙碌唔等於忠心；對齊了主，先有力氣郁。',
    verseRef: '馬太福音 6:33',
    verse: '你們要先求他的國和他的義，這些東西都要加給你們了。',
    wisdomKind: '勸戒',
    wisdom: '日程塞滿唔等於活得準；先求對齊，其餘先有位置。',
    devotionTitle: '今日三件真事',
    devotion: '若只能做三件「同神國有關」嘅事，你會揀邊三件？其餘可唔可以放低？',
    prayer: '主啊，校正我嘅優先次序，叫我唔好用忙去逃避祢。阿們。',
  },
  {
    characterId: 'oreo',
    title: '多一碗都得',
    story:
      '街市尾聲，檔主將剩餘菜葉裝袋想掉。Oreo 眼定定：「呢啲仲可煮。」小悠同檔主傾兩句，最終平價帶走。返屋企煮成湯，Mochi 講：「施比受更有福，唔係口號；係睇見有人缺，就伸手。」原來慷慨有時只係多一碗嘅距離。',
    verseRef: '使徒行傳 20:35',
    verse: '我凡事給你們作榜樣，叫你們知道應當這樣勞苦，扶助軟弱的人，又當記念主耶穌的話，說：施比受更為有福。',
    wisdomKind: '鼓勵',
    wisdom: '慷慨唔一定係巨款；係喺你有餘嘅位，願意鬆手。',
    devotionTitle: '今日鬆一隻手',
    devotion: '你今日有餘嘅係時間、食物、定一句鼓勵？可以鬆畀邊個？',
    prayer: '主啊，開我眼睇見有需要嘅人，亦俾我樂意施出。阿們。',
  },
  {
    characterId: 'siuyau',
    title: '唔好急住贏',
    story:
      '宿舍辯論賽，小悠想一句 KO 對方。耶穌嘅話忽然入腦——溫柔嘅人有福了。佢改口問：「可唔可以先講你最在意嘅一點？」對手愣住，氣氛轉軟。Oreo 事後講：「贏咗場，輸咗人，好蝕。」原來溫柔唔係弱；係拒絕用勝利去踩人。',
    verseRef: '馬太福音 5:5',
    verse: '溫柔的人有福了！因為他們必承受地土。',
    wisdomKind: '提醒',
    wisdom: '急住贏嘅人，往往最先失去同行者。',
    devotionTitle: '溫柔一次',
    devotion: '今日有冇一場「對話」你想贏多過想明白對方？可唔可以改問一句？',
    prayer: '主啊，教我溫柔，叫我唔好用道理去傷人。阿們。',
  },
  {
    characterId: 'mochi',
    title: '帳未清之前',
    story:
      '茶記找續出錯，小悠多收咗二十蚊。想當冇事，Mochi 卻拍住銀包：「未清嘅帳會跟住你走。」佢返去還錢，老闆愣住鞠躬。Oreo 細聲講：「義人的路，好像黎明的光。」原來微小誠實，先照見心入面有冇陰位。',
    verseRef: '箴言 4:18',
    verse: '但義人的路好像黎明的光，越照越明，直到日午。',
    wisdomKind: '警告',
    wisdom: '細嘅不義會偷光；誠實先令路越行越明。',
    devotionTitle: '清一筆帳',
    devotion: '有冇一句謊、一筆小數、一個藉口今日可以清？',
    prayer: '主啊，光照我隱密處，賜我勇氣行喺光中。阿們。',
  },
  {
    characterId: 'oreo',
    title: '等車嗰陣',
    story:
      '巴士又誤點，月台人人刷手機。小悠焦慮刷新到手指熱。Oreo 拉佢企定：「你等車，定車等你發脾氣？」Mochi 補：「忍耐唔係無事發生；係信有人喺掌舵。」車終於到，三人上車——原來等候本身，都可以係敬拜嘅操練。',
    verseRef: '詩篇 27:14',
    verse: '要等候耶和華！當壯膽，堅固你的心！我再說，要等候耶和華！',
    wisdomKind: '安慰',
    wisdom: '等候唔係空白；係心學識交控制權。',
    devotionTitle: '壯膽等候',
    devotion: '今日邊件事令你最難等？你可唔可以喺等候裡對神講一句真話？',
    prayer: '主啊，堅固我心，教我喺延誤裡仍然信靠祢。阿們。',
  },
  {
    characterId: 'siuyau',
    title: '姓名被叫到',
    story:
      '圖書館好靜，小悠以為冇人認得自己。鄰座同學忽然輕聲叫佢名，還返佢唔覺掉低嘅筆。心一熱——原來被記得，比被讚更暖。返茶記佢同 Oreo 講：「神亦都按著名呼喚。」Mochi 點頭：「咁你今日叫返邊個嘅名？」',
    verseRef: '以賽亞書 43:1',
    verse: '雅各啊，創造你的耶和華，以色列啊，造成你的那位，現在如此說：你不要害怕！因為我救贖了你。我曾提你的名召你，你是屬我的。',
    wisdomKind: '同理',
    wisdom: '被人叫名係被看見；你亦可以做個記得人嘅人。',
    devotionTitle: '叫一個名',
    devotion: '今日主動用名問候一個人。你感覺對方同自己有咩變化？',
    prayer: '主啊，多謝祢提我的名；亦教我用心記得身邊嘅人。阿們。',
  },
  {
    characterId: 'mochi',
    title: '飯桌上的和',
    story:
      '家庭聚餐火藥味濃，話題一轉政治就僵。小悠想離席，Mochi 卻遞筷子：「盡力與眾人和睦，唔係要你贏。」Oreo 轉話題問婆婆點整餸。氣氛慢回——原來和睦有時係主動放下「一定要講到盡」。',
    verseRef: '羅馬書 12:18',
    verse: '若是能行，總要盡力與眾人和睦。',
    wisdomKind: '勸戒',
    wisdom: '和睦唔等於冇立場；係揀喺可行之處先做人。',
    devotionTitle: '盡力那一步',
    devotion: '邊段關係你可以「盡力」多一步，而唔係要求對方先改？',
    prayer: '主啊，賜我智慧同柔和，叫我盡力成為和睦嘅人。阿們。',
  },
  {
    characterId: 'oreo',
    title: '口袋裡的五餅',
    story:
      '團契籌活動差預算，人人喊窮。Oreo 掏出兩舊餅乾：「我只有呢啲。」眾人笑完一齊湊，最後竟然夠。小悠望住拼盤：「五餅二魚唔係算術；係交出去之後，先見到夠。」原來稀少感有時來自緊握不放。',
    verseRef: '約翰福音 6:9',
    verse: '在這裡有一個孩童，帶著五個大麥餅、兩條魚，只是分給這許多人還算什麼呢？',
    wisdomKind: '名言',
    wisdom: '你覺得不夠嘅，交出去之後，神往往先做乘法。',
    devotionTitle: '交出你嘅小',
    devotion: '今日你覺得「太小唔值得獻」嘅係咩？可唔可以先交一步？',
    prayer: '主啊，收下我嘅小，叫我親眼見祢使它夠用。阿們。',
  },
  {
    characterId: 'siuyau',
    title: '夜深仍有路',
    story:
      '小悠失眠刷新聞，越刷越驚世界。忽然記起：耶穌說「我就是道路」。佢關掉螢幕，同 Oreo 低聲講：「我唔使自己開路，只要跟。」天未光，心先靜——原來恐懼放大未知；道路已經有名有姓。',
    verseRef: '約翰福音 14:6',
    verse: '耶穌說：「我就是道路、真理、生命；若不藉著我，沒有人能到父那裡去。」',
    wisdomKind: '安慰',
    wisdom: '迷失時唔使發明新路；返去認嗰位自稱係道路嘅主。',
    devotionTitle: '跟一步',
    devotion: '今晚／今日令你最慌嘅未知係咩？你可唔可以把它交返畀「道路」本身？',
    prayer: '主耶穌，祢是道路；領我一步，叫我唔好被恐懼拖走。阿們。',
  },
  {
    characterId: 'mochi',
    title: '鏡前唔化妝',
    story:
      '面試前小悠猛照鏡執儀容。Mochi 講：「外面執好，入面呢？」佢誠實答：「驚唔夠好。」Oreo 靠住：「神揀嘅唔係完璧；係願意去嘅人。」面試未必完美，但佢講真話——原來自信有時係承認不足仍赴約。',
    verseRef: '哥林多後書 12:9',
    verse: '他對我說：我的恩典夠你用的，因為我的能力是在人的軟弱上顯得完全。所以，我更喜歡誇自己的軟弱，好叫基督的能力覆庇我。',
    wisdomKind: '鼓勵',
    wisdom: '軟弱公開喺主面前，能力先有地方顯明。',
    devotionTitle: '承認一句弱',
    devotion: '你今日最想掩飾嘅不足係咩？可唔可以先向神講明？',
    prayer: '主啊，祢的恩典夠用；教我喺軟弱裡依靠祢。阿們。',
  },
  {
    characterId: 'oreo',
    title: '雨水打橫落',
    story:
      '颱風訊號懸掛，課室取消。小悠悶到拍窗。Oreo 拎出紙牌：「打風唔等於日廢。」Mochi 讀詩篇：「神是我們的避難所。」三人喺宿舍煮杯麵禱告——原來被迫停下嘅日子，都可以學避入磐石，而唔係滑入手機深淵。',
    verseRef: '詩篇 46:1',
    verse: '神是我們的避難所，是我們的力量，是我們在患難中隨時的幫助。',
    wisdomKind: '反思',
    wisdom: '外在風暴停課；內心避難所唔可以停開。',
    devotionTitle: '避難所在邊',
    devotion: '壓力來時你第一秒去邊？手機、食物、定禱告？今日可唔可以改去避難所？',
    prayer: '主啊，做我隨時的幫助；教我遇風先到祢那裡。阿們。',
  },
  {
    characterId: 'siuyau',
    title: '退一步睇清楚',
    story:
      '小組爭執誰對誰錯，聲線越來越高。小悠想插嘴仲裁，卻記起「快快的聽，慢慢的說」。佢舉起手：「我哋一人講兩分鐘，其他人只聽。」火慢慢降。事後 Oreo 講：「真理唔怕等；怕嘅係未聽完就宣判。」',
    verseRef: '雅各書 1:19',
    verse: '我親愛的弟兄們，這是你們所知道的。但你們各人要快快的聽，慢慢的說，慢慢的動怒。',
    wisdomKind: '提醒',
    wisdom: '聽慢兩拍，怒氣往往自己散一半。',
    devotionTitle: '快快的聽',
    devotion: '今日邊段對話你可以只聽、唔急住反駁？',
    prayer: '主啊，管住我嘅舌同怒，叫我先做聆聽嘅人。阿們。',
  },
  {
    characterId: 'mochi',
    title: '鹽喺湯裡',
    story:
      '茶記例湯淡口，老闆加一小撮鹽，全鑊醒咗。Mochi 對小悠講：「作光作鹽唔係企喺街拍戲；係溶入日常令味道對。」Oreo 點頭：「咁我今日嘅鹽，係唔講人是非。」原來門徒身份，常常藏喺無人鼓掌嘅選擇。',
    verseRef: '馬太福音 5:13',
    verse: '你們是世上的鹽。鹽若失了味，怎能叫它再鹹呢？以後無用，不過丟在外面，被人踐踏了。',
    wisdomKind: '名言',
    wisdom: '鹽失味之前，通常先係習慣咗妥協。',
    devotionTitle: '今日一撮鹽',
    devotion: '你嘅「味道」今日會出現喺邊個場景：說話、金錢、定螢幕時間？',
    prayer: '主啊，保守我唔失味，叫我喺日常裡成為有益嘅鹽。阿們。',
  },
  {
    characterId: 'oreo',
    title: '數算到如今',
    story:
      '小悠滑相簿，停喺一年前同一茶記位。當時以為過唔到期末；如今又坐喺度。Oreo 輕聲：「數算主恩唔係自我催眠；係對住事實多謝。」Mochi 舉杯：「到如今耶和華都幫助我們。」原來回望，係信心嘅複習課。',
    verseRef: '撒母耳記上 7:12',
    verse: '撒母耳將一塊石頭立在米斯巴和善的中間，給石頭起名叫以便以謝，說：到如今耶和華都幫助我們。',
    wisdomKind: '鼓勵',
    wisdom: '記得被幫助過，先有力氣行前面未知。',
    devotionTitle: '立一塊石',
    devotion: '寫低三件「到如今」神幫助過你嘅事。邊件你幾乎忘咗？',
    prayer: '主啊，多謝祢到如今的幫助；教我用記念去餵養信心。阿們。',
  },
  {
    characterId: 'siuyau',
    title: '空手去都得',
    story:
      '探訪長者，小悠覺得帶唔夠禮物好失禮。院友反而握住佢手：「你嚟就夠。」返程 Mochi 講：「有時我哋嘅『裝備焦慮』，其實係想控制場面。」Oreo 補：「神要嘅係人，唔係完美禮盒。」原來同在，先係最好嘅禮物。',
    verseRef: '希伯來書 13:2',
    verse: '不可忘記用愛心接待客旅；因為曾有接待客旅的，不知不覺就接待了天使。',
    wisdomKind: '同理',
    wisdom: '人在場，往往比禮物堆得更高。',
    devotionTitle: '帶自己去',
    devotion: '今日有邊個需要你「現身」多過需要你「帶嘢」？',
    prayer: '主啊，教我願意空手去愛人，亦信祢會供應所需。阿們。',
  },
  {
    characterId: 'mochi',
    title: '鋤禾日當午',
    story:
      '兼職洗碗到膊頭痛，小悠抱怨「做呢啲有咩意思」。師傅淡淡講：「你洗乾淨一隻碗，就有一個人食得安心。」返宿舍佢讀歌羅西書——無論做什麼，都要從心裡做。Oreo 講：「神聖唔限喺講台；亦可以喺水槽邊。」',
    verseRef: '歌羅西書 3:23',
    verse: '無論做什麼，都要從心裡做，像是給主做的，不是給人做的。',
    wisdomKind: '勸戒',
    wisdom: '工作嘅尊嚴，來自你為邊個而做，多過職位名稱。',
    devotionTitle: '從心裡做',
    devotion: '今日最想虎混嘅一件差事，可唔可以改做「給主做」？',
    prayer: '主啊，校正我嘅心，叫我喺小工裡仍然忠心。阿們。',
  },
  {
    characterId: 'oreo',
    title: '對上眼先',
    story:
      '小悠祈禱清單好長，句句「求祢俾」。忽然頓住：我有幾耐冇讚美？三人喺天台望星，先講三句「神啊，祢真好」。心境轉了，求的事仍在，但人唔再焦躁——原來敬拜重整慾望嘅次序。',
    verseRef: '詩篇 100:4',
    verse: '當稱謝進入他的門；當讚美進入他的院。當感謝他，稱頌他的名！',
    wisdomKind: '反思',
    wisdom: '未求之前先進入院門；慾望先對齊，祈求先唔變形。',
    devotionTitle: '先讚美三句',
    devotion: '暫停你嘅祈求清單。先講出三件你真心多謝神嘅事。',
    prayer: '主啊，教我以讚美進到祢面前，然後才陳明需要。阿們。',
  },
  {
    characterId: 'siuyau',
    title: '界線亦係愛',
    story:
      '同學午夜仍訊息要筆記，小悠秒回到眼腫。Mochi 搶過手機：「愛鄰舍，亦包括愛自己受造嘅身體。」翌日佢溫柔回覆：「朝早八點前我先覆你。」對方居然道歉。原來健康界線，唔係冷血；係拒絕把人變成工具。',
    verseRef: '馬可福音 6:31',
    verse: '他就說：你們來，同我暗暗的到曠野地方去歇一歇。這是因為來往的人多，他們連吃飯也沒有工夫。',
    wisdomKind: '提醒',
    wisdom: '連耶穌都叫門徒歇一歇；你唔係機器。',
    devotionTitle: '劃一條線',
    devotion: '邊個習慣正在偷你休息？今日可以溫柔但清楚講一句「之後先」？',
    prayer: '主啊，教我有智慧嘅界線，叫愛唔變耗盡。阿們。',
  },
  {
    characterId: 'mochi',
    title: '口袋聖經破咗',
    story:
      '小悠隨身聖經封面甩線，想換新。長者說：「我呢本更殘，但經文喺心。」當日佢背熟一節加拉太——不再只係「擁有一本」，而係「被擁有」。Oreo 講：「紙可以破；道破唔到你，除非你唔開。」',
    verseRef: '詩篇 119:11',
    verse: '我將你的話藏在心裡，免得我得罪你。',
    wisdomKind: '名言',
    wisdom: '藏喺心嘅話，先係風雨中仍在嘅糧。',
    devotionTitle: '藏一句',
    devotion: '揀一節經文今日背熟。它點提醒你面對眼前試探？',
    prayer: '主啊，將祢的話藏我心裡，作我腳前嘅燈。阿們。',
  },
  {
    characterId: 'oreo',
    title: '唔好只做觀眾',
    story:
      '教會招待缺人，人人企喺後排滑手機。小悠猶豫，Oreo 推佢一把：「觀眾位永遠最舒服，亦最凍。」佢去派程序表，對上幾對眼微笑。散會後心暖——原來服事唔係表演；係讓人覺得「有人喺度等我」。',
    verseRef: '彼得前書 4:10',
    verse: '各人要照所得的恩賜彼此服事，作神百般恩賜的好管家。',
    wisdomKind: '鼓勵',
    wisdom: '恩賜唔使完美先用；用出嚟先發現自己有。',
    devotionTitle: '走前一步',
    devotion: '邊個服事空缺你一直裝睇唔到？今日可唔可以問一句「我可唔可以幫」？',
    prayer: '主啊，叫我唔好只做觀眾，用我所有嘅去服事人。阿們。',
  },
  {
    characterId: 'siuyau',
    title: '對唔住講出口',
    story:
      '小悠無意中講大同學秘密，對方冷面。一整日心神不寧。Mochi：「遮醜唔會癒合。」佢鼓起勇氣道歉。對方沉默幾秒：「多謝你講返。」和好未即刻完美，但光已進來——原來認罪係關係嘅重開機，唔係面子工程。',
    verseRef: '雅各書 5:16',
    verse: '所以你們要彼此認罪，互相代求，使你們可以得醫治。義人祈禱所發的力量是大有功效的。',
    wisdomKind: '勸戒',
    wisdom: '道歉遲咗會痛；永遠唔講會爛。',
    devotionTitle: '一個對不起',
    devotion: '有冇一句「對不起」你拖住？今日寫低，若合適就送出。',
    prayer: '主啊，賜我謙卑同勇氣，去修補我弄破嘅關係。阿們。',
  },
  {
    characterId: 'mochi',
    title: '天亮前嗰更',
    story:
      '通宵溫書，小悠覺得神好遠。忽然窗外微光，Oreo 打喊：「最黑嗰陣，往往離早晨最近。」佢讀詩篇「晚上可能有哭泣」。眼淚落下仍翻頁——原來盼望唔係感覺；係信天亮會按約來到。',
    verseRef: '詩篇 30:5',
    verse: '因為，他的怒氣不過是轉眼之間；他的恩典乃是一生之久。一宿雖然有哭泣，早晨便必歡呼。',
    wisdomKind: '安慰',
    wisdom: '哭泣有期限；歡呼係約好嘅早晨。',
    devotionTitle: '等到早晨',
    devotion: '你而家「一宿的哭泣」係咩？你信早晨會嚟嗎？可以向誰講？',
    prayer: '主啊，靠近我嘅黑夜，用祢的約托住我到早晨。阿們。',
  },
  {
    characterId: 'oreo',
    title: '地圖以外',
    story:
      '三人行錯巷，GPS 轉圈。本地婆婆帶路：「跟我，唔好淨係睇機。」到站後小悠笑：「有時指引係個人，唔係像素。」想起腓利引導太監——原來門徒旅程，常有人被差來指下一哩。',
    verseRef: '使徒行傳 8:31',
    verse: '他說：沒有人指教我，怎能明白呢？於是請腓利上車，與他同坐。',
    wisdomKind: '同理',
    wisdom: '讀唔明嘅人生段落，需要願意上車同坐嘅人。',
    devotionTitle: '同坐一程',
    devotion: '邊個正讀唔明自己嘅「經文／處境」？你可以問：要唔要我陪你一程？',
    prayer: '主啊，差我去做腓利，亦賜我謙卑接受別人指路。阿們。',
  },
  {
    characterId: 'siuyau',
    title: '餘額唔夠驚',
    story:
      '月尾戶口預警，小悠手震。想兼多兩份工，身體卻在抗議。小組姐姐分享：「不要為明天憂慮」唔係叫人懶；係今日忠心，明天交畀父。佢列出必須／想要，砍掉衝動消費——原來憂慮常扮成「負責任」。',
    verseRef: '馬太福音 6:34',
    verse: '所以，不要為明天憂慮，因為明天自有明天的憂慮；一天的難處一天當就夠了。',
    wisdomKind: '警告',
    wisdom: '透支明天嘅焦慮，會掏空今日嘅忠心。',
    devotionTitle: '一天的難處',
    devotion: '把「明天清單」暫時合上。今日真正要面對嘅一件難處係咩？',
    prayer: '天父，我把明天交畀祢；賜我力量過好今日。阿們。',
  },
  {
    characterId: 'mochi',
    title: '笑完之後',
    story:
      '短片使人狂笑，刷完卻更空。Mochi 關咗自動播放：「喜樂同麻痺好似，但醒嗰陣唔同。」三人改去天台傾偈、為朋友禱告。笑仍在，卻有重量——原來喜樂可以深，唔一定要淺薄連續播。',
    verseRef: '腓立比書 4:4',
    verse: '你們要靠主常常喜樂。我再說，你們要喜樂。',
    wisdomKind: '反思',
    wisdom: '靠主嘅喜樂，經得起關掉螢幕之後仍在。',
    devotionTitle: '喜樂從邊來',
    devotion: '今日令你開心嘅，有幾多係「靠主」，幾多係純粹刺激？',
    prayer: '主啊，教我常常靠祢喜樂，唔好被空虛嘅娛樂餵養。阿們。',
  },
  {
    characterId: 'oreo',
    title: '門開一條縫',
    story:
      '小悠怕傳福音變講價，寧願唔開口。茶記老闆忽然問：「你成日開心啲，信咩？」Oreo 踢腳：「門開咗啦。」佢只講一句：「我跟耶穌學做人。」對方點頭要聯絡——原來見證常係縫，唔係演講稿。',
    verseRef: '彼得前書 3:15',
    verse:
      '只要心裡尊基督為聖。有人問你們心中盼望的緣由，就要常作準備，以溫柔、敬畏的心回答各人。',
    wisdomKind: '鼓勵',
    wisdom: '預備好嘅心，比預備好嘅講稿更重要。',
    devotionTitle: '溫柔回答',
    devotion: '若今日有人問你盼望從何而來，你會用一句咩說話？',
    prayer: '主啊，尊祢為聖在我心；賜我溫柔嘅口去回答人。阿們。',
  },
  {
    characterId: 'siuyau',
    title: '搬走石頭之前',
    story:
      '朋友痛苦，小悠想即刻「醫好」對方。讀到馬大同馬利亞嘅故事，耶穌先哭，先同在。佢改為坐住聽一小時。朋友走時講：「多謝你冇急住搬我嘅石頭。」——有時神先叫我哋做眼淚，先做神蹟。',
    verseRef: '約翰福音 11:35',
    verse: '耶穌哭了。',
    wisdomKind: '同理',
    wisdom: '最短經文，裝住最深陪伴。',
    devotionTitle: '先哭再搬',
    devotion: '邊個痛苦你一直想「解決」？今日可唔可以先同在、先聽？',
    prayer: '主耶穌，賜我祢嘅眼淚同耐性，叫我做人嘅同伴多過做修理匠。阿們。',
  },
  {
    characterId: 'mochi',
    title: '秤上嘅誠實',
    story:
      '二手平台賣機，買家問有冇花。小悠想寫「完美」。Mochi 搶手機：「寫清楚刮痕。」成交慢咗，但良心安。對方留言多謝誠實——原來交易嘅天平，最後秤嘅係人，唔止係貨。',
    verseRef: '箴言 11:1',
    verse: '詭詐的天平為耶和華所憎惡；公平的法碼為他所喜悅。',
    wisdomKind: '警告',
    wisdom: '小小誇大，已經係天平傾斜。',
    devotionTitle: '公平的法碼',
    devotion: '今日你嘅說話、簡歷、定報價，有冇一處喺度「傾斜」？',
    prayer: '主啊，教我愛慕誠實，連細位都用公平嘅法碼。阿們。',
  },
  {
    characterId: 'oreo',
    title: '留守嘅榮耀',
    story:
      '同學出國交換，小悠留港兼職養家，覺得自己好失敗。小組長講：「留守亦可以係召命。」佢讀耶利米書——在城中求好處。洗碗時忽然釋然：舞台唔止喺機場；亦可以喺屋企飯桌。',
    verseRef: '耶利米書 29:7',
    verse: '我所使你們被擄到的那城，你們要為那城求平安，為那城禱告耶和華；因為那城得平安，你們也隨著得平安。',
    wisdomKind: '鼓勵',
    wisdom: '榮耀唔等於遠走；忠心留低亦可以發光。',
    devotionTitle: '為呢城求',
    devotion: '你今日「留低」嘅位置係邊？可以點樣為呢度求平安？',
    prayer: '主啊，悦納我嘅留守，教我為呢城、呢家求平安。阿們。',
  },
  {
    characterId: 'siuyau',
    title: '種子落泥',
    story:
      '活動人數少，小悠覺得丟架。講員卻說：「一粒麥子不落在地裡死了……」散場一個新生留下傾偈。Oreo 細聲：「今晚嘅『死』，可能係明日嘅穗。」原來果效唔急喺點擊率；急喺肯落泥。',
    verseRef: '約翰福音 12:24',
    verse: '我實實在在的告訴你們，一粒麥子不落在地裡死了，仍舊是一粒，若是死了，就結出許多子粒來。',
    wisdomKind: '反思',
    wisdom: '表面冷清，地下可能喺發芽。',
    devotionTitle: '肯落泥',
    devotion: '邊件服事／關係你嫌「冇回報」？若當它係落泥，你仲肯嗎？',
    prayer: '主啊，教我甘心落泥，把結果交畀祢時間。阿們。',
  },
]

/** First day of the illustrated daily archive (Asia/Hong_Kong). */
export const DAILY_ARCHIVE_START = '2026-11-18'

/** Calendar date in Asia/Hong_Kong (YYYY-MM-DD). */
export function dateKey(d = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Hong_Kong',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(d)
}

/** Tomorrow's calendar date in Asia/Hong_Kong (YYYY-MM-DD). */
export function tomorrowKey(from = new Date()): string {
  const start = dateKey(from)
  for (let i = 1; i <= 48; i++) {
    const probe = new Date(from.getTime() + i * 60 * 60 * 1000)
    const key = dateKey(probe)
    if (key !== start) return key
  }
  return dateKey(new Date(from.getTime() + 24 * 60 * 60 * 1000))
}

/** Add calendar days in Asia/Hong_Kong (ISO date in → ISO date out). */
export function addDaysKey(isoDate: string, days: number): string {
  const base = new Date(`${isoDate}T12:00:00+08:00`)
  if (Number.isNaN(base.getTime())) return isoDate
  return dateKey(new Date(base.getTime() + days * 86_400_000))
}

/** Seven HK calendar days starting at `start` (default today). */
export function weekDatesFrom(start = dateKey()): string[] {
  return Array.from({ length: 7 }, (_, i) => addDaysKey(start, i))
}

/** Whole days from archive start to `date` (0 = first day). */
export function daysSinceArchiveStart(date: string): number {
  const start = new Date(`${DAILY_ARCHIVE_START}T12:00:00+08:00`).getTime()
  const at = new Date(`${date}T12:00:00+08:00`).getTime()
  if (Number.isNaN(start) || Number.isNaN(at)) return 0
  return Math.max(0, Math.floor((at - start) / 86_400_000))
}

export function getSampleStoryForDate(date = dateKey()): DailyStory {
  // Index from archive day-0 so we never re-hit the same title every 8 epoch days.
  const idx = daysSinceArchiveStart(date) % pool.length
  const base = pool[idx]
  return { ...base, date, sample: true }
}

/** Titles currently in the sample pool (for generators to avoid). */
export function samplePoolTitles(): string[] {
  return pool.map((p) => p.title)
}
