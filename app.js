const FORM_LABELS = {
  active: "主動",
  passive: "被動",
  causative: "使役",
  causativePassive: "使役被動",
};

const QUESTION_BANK = [
  {
    id: "q01",
    target: "causative",
    tags: ["責任判斷", "使役", "業務"],
    sentence: "納期が迫っているとはいえ、新人にここまでの量の資料を一晩で ___ のは無理がある。",
    options: ["読ませる", "読まれる", "読まされる", "読む"],
    answer: "読ませる",
    translation: "雖然截止日快到了，但要新人一晚讀完這麼多資料也太勉強了。",
    cue: "「新人に」後面接動作，整句在評價『讓新人做』這件事是否合理。",
    explanation: "句子的主題不是新人被迫的感受，而是安排者讓新人做這件事本身，所以用使役。",
    wrongNotes: {
      読む: "新人自己主動讀，無法接在「新人に」後面表達安排。",
      読まれる: "被動會變成資料或某人被讀，和句意不合。",
      読まされる: "焦點會落在新人被迫讀，這句焦點是『讓新人讀』這個安排是否過分。",
    },
  },
  {
    id: "q02",
    target: "causativePassive",
    tags: ["被迫", "使役被動", "職場"],
    sentence: "会議で反対意見を述べたばかりに、彼はその後の報告書をすべて一人で ___ ことになった。",
    options: ["書く", "書かれる", "書かせる", "書かされる"],
    answer: "書かされる",
    translation: "就因為在會議上提出反對意見，他後來被迫一個人寫全部的報告書。",
    cue: "「ばかりに」帶有不情願的後果，主語實際做了動作但不是出於自願。",
    explanation: "主語彼是實際寫報告的人，但這件事是被迫承擔的結果，應選使役被動。",
    wrongNotes: {
      書く: "只表示自己寫，少了被迫承擔的語感。",
      書かれる: "表示被寫，主語不會是寫報告的人。",
      書かせる: "表示他讓別人寫，和『一人で』矛盾。",
    },
  },
  {
    id: "q03",
    target: "passive",
    tags: ["受害被動", "被動", "日常"],
    sentence: "大事な説明をしている最中に隣で大声で ___ 、肝心なところが聞き取れなかった。",
    options: ["話した", "話された", "話させた", "話さされた"],
    answer: "話された",
    translation: "正在說明重要事項時，旁邊有人大聲說話，害我沒聽到關鍵部分。",
    cue: "主語省略，但說話者受到別人的動作影響，這是受害被動。",
    explanation: "不是單純描述別人說話，而是說話者因對方的行為受害，所以用被動。",
    wrongNotes: {
      話した: "只是主動說話，沒有受害感。",
      話させた: "表示讓某人說話，句中沒有安排者。",
      話さされた: "表示被迫說話，但實際說話的人不是說話者本人。",
    },
  },
  {
    id: "q04",
    target: "active",
    tags: ["自主判斷", "主動", "評論"],
    sentence: "周囲が止めたにもかかわらず、彼は自分の判断で最後まで計画を ___ 。",
    options: ["進めた", "進められた", "進めさせた", "進めさせられた"],
    answer: "進めた",
    translation: "即使周圍的人阻止，他仍憑自己的判斷把計畫推進到最後。",
    cue: "「自分の判断で」明確表示主語主動決定並行動。",
    explanation: "句子強調主語自己的判斷與行動，因此用主動。",
    wrongNotes: {
      進められた: "被動會變成計畫被推進或他被迫推進，與自分の判断で矛盾。",
      進めさせた: "表示他讓別人推進。",
      進めさせられた: "表示他被迫推進，和自主判斷相反。",
    },
  },
  {
    id: "q05",
    target: "causative",
    tags: ["許可", "使役", "教育"],
    sentence: "失敗も経験のうちだとして、先生は学生に最後まで自分で ___ 。",
    options: ["考えた", "考えられた", "考えさせた", "考えさせられた"],
    answer: "考えさせた",
    translation: "老師認為失敗也是經驗的一部分，所以讓學生自己思考到最後。",
    cue: "使役不一定是強迫，也可以表示允許或放手讓對方做。",
    explanation: "先生是安排者，學生是實際思考的人；語氣偏教育性的使役。",
    wrongNotes: {
      考えた: "主語會變成老師自己思考。",
      考えられた: "被動或可能的語感都不符合『先生は学生に』。",
      考えさせられた: "表示老師被迫思考，主語和語意都不合。",
    },
  },
  {
    id: "q06",
    target: "passive",
    tags: ["物主被動", "被動", "受害"],
    sentence: "電車で居眠りをしている間に財布を ___ 、その日の予定がすべて狂ってしまった。",
    options: ["盗んだ", "盗まれた", "盗ませた", "盗まされた"],
    answer: "盗まれた",
    translation: "在電車上打瞌睡時錢包被偷，導致當天所有行程都亂了。",
    cue: "日文常用「財布を盗まれた」表達自己的東西被偷而受害。",
    explanation: "錢包是被偷的對象，說話者是受害者，因此用被動。",
    wrongNotes: {
      盗んだ: "變成自己偷了錢包。",
      盗ませた: "表示讓別人偷。",
      盗まされた: "表示被迫去偷，語意完全不同。",
    },
  },
  {
    id: "q07",
    target: "causativePassive",
    tags: ["不本意", "使役被動", "家庭"],
    sentence: "休みの日ぐらい寝ていたかったのに、朝から父に庭の掃除を ___ 。",
    options: ["する", "される", "させる", "させられる"],
    answer: "させられる",
    translation: "難得休假本想睡覺，卻一大早就被父親逼著打掃庭院。",
    cue: "「寝ていたかったのに」提示主語不情願，後面是被迫做。",
    explanation: "主語實際做打掃，但不是自願，而是父親要求，所以用使役被動。",
    wrongNotes: {
      する: "只表示自己做，沒有被迫感。",
      される: "表示被做，不能表示自己被迫去打掃。",
      させる: "表示自己讓別人做。",
    },
  },
  {
    id: "q08",
    target: "causative",
    tags: ["讓步", "使役", "管理"],
    sentence: "多少時間がかかってもかまわないから、今回は部下に一から資料を ___ つもりだ。",
    options: ["作る", "作られる", "作らせる", "作らされる"],
    answer: "作らせる",
    translation: "即使花點時間也沒關係，這次我打算讓部下從零開始做資料。",
    cue: "說話者是安排者，部下是實際做資料的人。",
    explanation: "主語打算讓部下做，語氣是培養或安排，不是部下被迫的視角。",
    wrongNotes: {
      作る: "表示說話者自己做資料。",
      作られる: "表示資料被做出來，焦點不對。",
      作らされる: "表示說話者被迫做資料。",
    },
  },
  {
    id: "q09",
    target: "passive",
    tags: ["評價被動", "被動", "心理"],
    sentence: "自分ではよかれと思ってしたことだったが、周囲からは余計なことをしたと ___ しまった。",
    options: ["思った", "思われて", "思わせて", "思わされて"],
    answer: "思われて",
    translation: "自己以為是好意，但周圍的人卻認為那是多管閒事。",
    cue: "「周囲から」表示評價來源，主語承受他人的看法。",
    explanation: "這裡是『被周圍的人認為』，所以用被動。",
    wrongNotes: {
      思った: "變成自己這麼想。",
      思わせて: "表示讓周圍的人這麼想，語法上可行但不接後面的しまった語感。",
      思わされて: "表示被迫去想，和他人評價不同。",
    },
  },
  {
    id: "q10",
    target: "active",
    tags: ["決意", "主動", "文章語"],
    sentence: "批判を受けることは覚悟の上で、彼女はあえて本名で意見を ___ 。",
    options: ["述べた", "述べられた", "述べさせた", "述べさせられた"],
    answer: "述べた",
    translation: "她明知會受到批評，仍敢用本名發表意見。",
    cue: "「覚悟の上で」「あえて」都表示主體有意識地選擇行動。",
    explanation: "主語自己決定表達意見，所以用主動。",
    wrongNotes: {
      述べられた: "變成被陳述或被迫陳述，削弱主體性。",
      述べさせた: "表示她讓別人發表意見。",
      述べさせられた: "表示她被迫發表，和あえて矛盾。",
    },
  },
  {
    id: "q11",
    target: "causativePassive",
    tags: ["制度批判", "使役被動", "文章語"],
    sentence: "制度上の都合という理由だけで、利用者は何度も同じ書類を ___ ている。",
    options: ["提出して", "提出され", "提出させ", "提出させられ"],
    answer: "提出させられ",
    translation: "只因制度上的理由，使用者被迫一再提交同樣的文件。",
    cue: "利用者是實際提交的人，但原因是制度要求。",
    explanation: "主語被制度迫使做動作，因此是使役被動。",
    wrongNotes: {
      提出して: "只表示使用者提交，少了制度迫使的批判語氣。",
      提出され: "表示文件被提交，主語利用者不合。",
      提出させ: "表示利用者讓別人提交。",
    },
  },
  {
    id: "q12",
    target: "passive",
    tags: ["尊敬干擾", "被動", "新聞語"],
    sentence: "新しい方針は十分な説明のないまま突然 ___ ため、現場では混乱が広がった。",
    options: ["発表した", "発表された", "発表させた", "発表させられた"],
    answer: "発表された",
    translation: "新方針在沒有充分說明的情況下突然被公布，因此現場一片混亂。",
    cue: "主語是方針，方針不是自己公布，而是被公布。",
    explanation: "物作主語時，常用被動描述公告、決定、實施等事件。",
    wrongNotes: {
      発表した: "方針不能自己發表。",
      発表させた: "表示方針讓某人發表，不自然。",
      発表させられた: "表示方針被迫發表，不合語意。",
    },
  },
  {
    id: "q13",
    target: "causative",
    tags: ["放任", "使役", "教育"],
    sentence: "親が先回りして答えを教えるより、子どもに試行錯誤を ___ ほうが学びは深い。",
    options: ["する", "される", "させる", "させられる"],
    answer: "させる",
    translation: "比起父母搶先告訴答案，讓孩子嘗試錯誤更能深化學習。",
    cue: "這裡的使役是『讓其經驗』，不是強迫。",
    explanation: "父母或教育者安排孩子經歷試錯，因此用使役。",
    wrongNotes: {
      する: "變成孩子自己做，但句型是「子どもに」。",
      される: "表示被做，不合試行錯誤。",
      させられる: "表示孩子被迫，這句語氣是教育上的放手。",
    },
  },
  {
    id: "q14",
    target: "causativePassive",
    tags: ["同調壓力", "使役被動", "心理"],
    sentence: "本当は納得していなかったが、その場の空気に逆らえず、結局賛成意見を ___ 。",
    options: ["言った", "言われた", "言わせた", "言わされた"],
    answer: "言わされた",
    translation: "其實並不認同，但無法違抗當場氣氛，最後被迫說出贊成意見。",
    cue: "「納得していなかった」「逆らえず」都表示不情願。",
    explanation: "主語最後說了話，但那不是自主表態，而是情境壓力造成的結果。",
    wrongNotes: {
      言った: "只表示說了，少了被迫感。",
      言われた: "表示被別人說。",
      言わせた: "表示讓別人說。",
    },
  },
  {
    id: "q15",
    target: "passive",
    tags: ["迷惑被動", "被動", "日常"],
    sentence: "締め切り直前に担当者に突然 ___ 、こちらで一から確認し直す羽目になった。",
    options: ["辞めた", "辞められた", "辞めさせた", "辞めさせられた"],
    answer: "辞められた",
    translation: "截止前負責人突然辭職，害我方不得不從頭確認。",
    cue: "自己不是辭職的人，但因對方辭職而受害，這是迷惑被動。",
    explanation: "日文會用被動表達他人的動作對自己造成困擾。",
    wrongNotes: {
      辞めた: "只是負責人辭職，沒有說出受害視角。",
      辞めさせた: "表示我方讓負責人辭職。",
      辞めさせられた: "表示主語被迫辭職，不合文意。",
    },
  },
  {
    id: "q16",
    target: "active",
    tags: ["自發行動", "主動", "論述"],
    sentence: "上司に促されたわけではなく、彼は問題の重大さに気づいて自ら調査を ___ 。",
    options: ["始めた", "始められた", "始めさせた", "始めさせられた"],
    answer: "始めた",
    translation: "不是上司催促，而是他意識到問題嚴重性後主動開始調查。",
    cue: "「促されたわけではなく」「自ら」明確排除被迫。",
    explanation: "主語主動開始調查，用主動形。",
    wrongNotes: {
      始められた: "可能或被動語感都會削弱自ら的意思。",
      始めさせた: "表示他讓別人開始。",
      始めさせられた: "表示被迫開始，和句中線索相反。",
    },
  },
  {
    id: "q17",
    target: "causative",
    tags: ["管理責任", "使役", "安全"],
    sentence: "危険性を十分に理解していない作業員に機械を ___ べきではない。",
    options: ["使う", "使われる", "使わせる", "使わされる"],
    answer: "使わせる",
    translation: "不應讓尚未充分理解危險性的作業員使用機器。",
    cue: "「作業員に」加上「べきではない」是在批評讓人做的安排。",
    explanation: "讓作業員使用機器是管理者的安排，因此用使役。",
    wrongNotes: {
      使う: "表示作業員使用，但句型需要讓其使用。",
      使われる: "表示機器被使用，焦點不同。",
      使わされる: "表示作業員被迫使用，但句子在談管理者不該讓其使用。",
    },
  },
  {
    id: "q18",
    target: "passive",
    tags: ["新聞語", "被動", "事件"],
    sentence: "関係者の証言によれば、問題のデータは会議の直前に ___ という。",
    options: ["消した", "消された", "消させた", "消さされた"],
    answer: "消された",
    translation: "據相關人士證言，有問題的資料在會議前夕被刪除了。",
    cue: "主語是データ，資料不能自己刪除。",
    explanation: "資料是被刪除的對象，動作者不明或不想明說時用被動。",
    wrongNotes: {
      消した: "資料不能自己刪除。",
      消させた: "表示資料讓別人刪除，不自然。",
      消さされた: "表示被迫刪除，但主語不是刪除的人。",
    },
  },
  {
    id: "q19",
    target: "causativePassive",
    tags: ["責任轉嫁", "使役被動", "職場"],
    sentence: "本来なら上司が説明すべき内容まで、なぜか新人の私が取引先に ___ 。",
    options: ["説明した", "説明された", "説明させた", "説明させられた"],
    answer: "説明させられた",
    translation: "連本來應該由上司說明的內容，不知為何也被迫由新人如我向客戶說明。",
    cue: "「本来なら上司が」「なぜか新人の私が」帶有被迫承擔不合理任務。",
    explanation: "主語是實際說明的人，但任務被不合理地推給他，所以用使役被動。",
    wrongNotes: {
      説明した: "只表示我說明，沒有責任被轉嫁的語氣。",
      説明された: "表示我被說明。",
      説明させた: "表示我讓別人說明。",
    },
  },
  {
    id: "q20",
    target: "causative",
    tags: ["許可", "使役", "組織"],
    sentence: "本人の希望を尊重し、会社は一年間海外で研究を ___ ことにした。",
    options: ["続ける", "続けられる", "続けさせる", "続けさせられる"],
    answer: "続けさせる",
    translation: "公司尊重本人的希望，決定讓他在海外繼續研究一年。",
    cue: "使役可以表示許可，尤其和希望を尊重し一起出現。",
    explanation: "公司允許本人繼續研究，因此是使役，不是強迫。",
    wrongNotes: {
      続ける: "主語會變成公司自己繼續研究。",
      続けられる: "可能或被動皆不符合会社は本人に的關係。",
      続けさせられる: "表示公司被迫繼續，主語關係錯。",
    },
  },
  {
    id: "q21",
    target: "active",
    tags: ["論文語", "主動", "判斷"],
    sentence: "先行研究の問題点を踏まえ、本稿では調査対象を三つの地域に ___ 。",
    options: ["限る", "限られる", "限らせる", "限らされる"],
    answer: "限る",
    translation: "基於先行研究的問題點，本文將調查對象限定於三個地區。",
    cue: "論文作者自己設定研究範圍，沒有被動或使役關係。",
    explanation: "本稿では常用主動表述本文的處理方式。",
    wrongNotes: {
      限られる: "表示被限定，多用於客觀限制，不符合作者主動設定。",
      限らせる: "表示讓別人限定。",
      限らされる: "表示被迫限定，句中沒有外力。",
    },
  },
  {
    id: "q22",
    target: "passive",
    tags: ["規則", "被動", "公告"],
    sentence: "安全上の理由から、会場内への飲食物の持ち込みは固く ___ ている。",
    options: ["禁じ", "禁じられ", "禁じさせ", "禁じさせられ"],
    answer: "禁じられ",
    translation: "基於安全理由，嚴格禁止攜帶飲食物進入會場。",
    cue: "規則或制度中常用被動表達『被禁止』。",
    explanation: "持ち込み是被禁止的事項，主語不是禁止者，所以用被動。",
    wrongNotes: {
      禁じ: "主動禁止，缺少禁止者。",
      禁じさせ: "表示讓某人禁止。",
      禁じさせられ: "表示被迫禁止，語意不自然。",
    },
  },
  {
    id: "q23",
    target: "causativePassive",
    tags: ["制度批判", "使役被動", "生活"],
    sentence: "窓口の手続きが複雑で、利用者は同じ説明を何度も ___ 。",
    options: ["繰り返す", "繰り返される", "繰り返させる", "繰り返させられる"],
    answer: "繰り返させられる",
    translation: "窗口手續很複雜，使用者被迫一次又一次重複同樣的說明。",
    cue: "利用者實際重複說明，但原因是不合理的制度流程。",
    explanation: "主語被制度迫使做動作，屬於使役被動。",
    wrongNotes: {
      繰り返す: "只描述重複，少了被迫感。",
      繰り返される: "表示說明被重複，主語利用者不合。",
      繰り返させる: "表示使用者讓別人重複。",
    },
  },
  {
    id: "q24",
    target: "passive",
    tags: ["心理受害", "被動", "人際"],
    sentence: "何気なく言った一言を深読み ___ 、その後の関係がぎくしゃくしてしまった。",
    options: ["して", "されて", "させて", "させられて"],
    answer: "されて",
    translation: "隨口說的一句話被過度解讀，之後關係變得尷尬。",
    cue: "一言是被深読み的對象。",
    explanation: "說話者的一句話受到他人解讀，造成不良結果，用被動。",
    wrongNotes: {
      して: "表示自己過度解讀。",
      させて: "表示讓別人過度解讀。",
      させられて: "表示被迫過度解讀，不合語意。",
    },
  },
  {
    id: "q25",
    target: "causative",
    tags: ["展示", "使役", "商務"],
    sentence: "商品の魅力を伝えるには、説明を聞かせるだけでなく、実際に客に手に取って ___ 必要がある。",
    options: ["見る", "見られる", "見せる", "見させられる"],
    answer: "見せる",
    translation: "要傳達商品魅力，不只要讓客人聽說明，也需要實際讓客人拿在手上看。",
    cue: "「客に」表示讓客人做／看，這裡是促成體驗。",
    explanation: "讓客人看或體驗商品，應用使役或使役相關表現。",
    wrongNotes: {
      見る: "表示客人自己看，但句型需要『讓客人看』。",
      見られる: "表示被看或能看。",
      見させられる: "表示被迫看，商務體驗語境不合。",
    },
  },
  {
    id: "q26",
    target: "active",
    tags: ["意志", "主動", "敘述"],
    sentence: "誰かに頼まれたからではなく、彼は被災地の現状を自分の目で ___ ために現地へ向かった。",
    options: ["見る", "見られる", "見させる", "見させられる"],
    answer: "見る",
    translation: "不是因為別人拜託，他是為了親眼看看災區現況而前往當地。",
    cue: "「自分の目で」強調主語親自看。",
    explanation: "主語自己看，所以用主動。",
    wrongNotes: {
      見られる: "可能或被動語感會偏離親自看的意思。",
      見させる: "表示讓別人看。",
      見させられる: "表示被迫看。",
    },
  },
  {
    id: "q27",
    target: "passive",
    tags: ["決定被動", "被動", "組織"],
    sentence: "本人の意向を確認しないまま、異動先だけが先に ___ しまった。",
    options: ["決めた", "決められて", "決めさせて", "決めさせられて"],
    answer: "決められて",
    translation: "還沒確認本人意願，調職地點就先被決定了。",
    cue: "異動先是被決定的對象，且帶有不滿。",
    explanation: "主語是決定事項，不是決定者，所以用被動。",
    wrongNotes: {
      決めた: "異動先不能自己決定。",
      決めさせて: "表示讓別人決定。",
      決めさせられて: "表示被迫決定，但主語不是人。",
    },
  },
  {
    id: "q28",
    target: "causativePassive",
    tags: ["文章語", "使役被動", "心理"],
    sentence: "彼の話を聞いていると、こちらまで自分の生き方を ___ ような気持ちになる。",
    options: ["考える", "考えられる", "考えさせる", "考えさせられる"],
    answer: "考えさせられる",
    translation: "聽他說話，連我都會不由得開始思考自己的生活方式。",
    cue: "「考えさせられる」也可表示被某事觸動而不得不思考。",
    explanation: "不是外力命令，而是內容自然引發思考，N1 常見抽象使役被動。",
    wrongNotes: {
      考える: "只是主動思考，少了被觸發的語感。",
      考えられる: "可能或自發，但不如考えさせられる能表達受觸動。",
      考えさせる: "表示我讓別人思考。",
    },
  },
  {
    id: "q29",
    target: "causative",
    tags: ["政策", "使役", "社會"],
    sentence: "自治体は高齢者を孤立させないため、地域の活動に参加 ___ 仕組みを整えている。",
    options: ["する", "される", "させる", "させられる"],
    answer: "させる",
    translation: "自治體為了不讓高齡者孤立，正在建立讓他們參與地方活動的機制。",
    cue: "仕組みが人の行動を促す，重點是促成參與。",
    explanation: "自治體設計制度讓高齡者參與活動，因此用使役。",
    wrongNotes: {
      する: "高齡者主動參與，少了制度促成的語感。",
      される: "表示被參加，不自然。",
      させられる: "表示被迫參加，但句意是防止孤立的安排。",
    },
  },
  {
    id: "q30",
    target: "passive",
    tags: ["尊敬干擾", "被動", "文章語"],
    sentence: "この小説は発表当初こそ評価が低かったが、近年になって再び注目 ___ ようになった。",
    options: ["する", "される", "させる", "させられる"],
    answer: "される",
    translation: "這部小說剛發表時評價不高，但近年又開始受到關注。",
    cue: "作品是被關注的對象。",
    explanation: "注目する的對象作主語時，用注目される。",
    wrongNotes: {
      する: "作品不能主動關注。",
      させる: "表示作品讓別人關注，語法可能但不是固定自然表現。",
      させられる: "表示被迫關注，主語和語意不合。",
    },
  },
];

let quiz = [];
let currentIndex = 0;
let answers = [];
let currentQuestion = null;

const els = {
  questionTotal: document.querySelector("#question-total"),
  form: document.querySelector("#settings-form"),
  questionCount: document.querySelector("#question-count"),
  modeSelect: document.querySelector("#practice-mode"),
  quizPanel: document.querySelector("#quiz-panel"),
  resultPanel: document.querySelector("#result-panel"),
  progressLabel: document.querySelector("#progress-label"),
  scoreLabel: document.querySelector("#score-label"),
  progressBar: document.querySelector("#progress-bar"),
  modeTag: document.querySelector("#mode-tag"),
  levelTag: document.querySelector("#level-tag"),
  questionText: document.querySelector("#question-text"),
  questionHint: document.querySelector("#question-hint"),
  cueButton: document.querySelector("#cue-button"),
  questionCue: document.querySelector("#question-cue"),
  options: document.querySelector("#answer-options"),
  feedback: document.querySelector("#feedback"),
  nextButton: document.querySelector("#next-button"),
  restartButton: document.querySelector("#restart-button"),
  againButton: document.querySelector("#again-button"),
  resultSummary: document.querySelector("#result-summary"),
  weaknessReport: document.querySelector("#weakness-report"),
};

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startQuiz(event) {
  event.preventDefault();
  const count = Math.min(QUESTION_BANK.length, Math.max(5, Number(els.questionCount.value) || 12));
  els.questionCount.value = count;
  quiz = shuffle(QUESTION_BANK).slice(0, count);
  currentIndex = 0;
  answers = [];
  els.quizPanel.classList.remove("hidden");
  els.resultPanel.classList.add("hidden");
  renderQuestion();
}

function renderQuestion() {
  currentQuestion = quiz[currentIndex];
  const correctCount = answers.filter((item) => item.correct).length;
  const isExamMode = els.modeSelect.value === "exam";

  els.progressLabel.textContent = `第 ${currentIndex + 1} 題 / ${quiz.length}`;
  els.scoreLabel.textContent = `答對 ${correctCount} 題`;
  els.progressBar.style.width = `${(currentIndex / quiz.length) * 100}%`;
  els.modeTag.textContent = isExamMode ? "模擬考" : "練習";
  els.levelTag.textContent = "N1 風格";
  els.questionText.textContent = currentQuestion.sentence;
  els.questionHint.textContent = currentQuestion.translation;
  els.questionHint.classList.add("hidden");
  els.questionCue.textContent = currentQuestion.cue;
  els.questionCue.classList.add("hidden");
  els.cueButton.classList.toggle("hidden", isExamMode);
  els.feedback.classList.add("hidden");
  els.feedback.classList.remove("wrong");
  els.nextButton.classList.add("hidden");
  els.options.innerHTML = "";

  shuffle(currentQuestion.options).forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option";
    button.textContent = option;
    button.dataset.value = option;
    button.addEventListener("click", () => answerQuestion(option));
    els.options.append(button);
  });

  alignToQuiz();
}

function answerQuestion(selected) {
  const isCorrect = selected === currentQuestion.answer;
  answers.push({
    question: currentQuestion,
    selected,
    correct: isCorrect,
  });

  [...els.options.children].forEach((button) => {
    button.disabled = true;
    if (button.dataset.value === currentQuestion.answer) button.classList.add("correct");
    if (button.dataset.value === selected && !isCorrect) button.classList.add("wrong");
  });

  els.feedback.innerHTML = buildFeedback(currentQuestion, selected, isCorrect);
  els.feedback.classList.toggle("wrong", !isCorrect);
  els.feedback.classList.remove("hidden");
  els.questionHint.classList.remove("hidden");
  els.nextButton.textContent = currentIndex === quiz.length - 1 ? "看分析" : "下一題";
  els.nextButton.classList.remove("hidden");
  els.progressBar.style.width = `${((currentIndex + 1) / quiz.length) * 100}%`;
  els.scoreLabel.textContent = `答對 ${answers.filter((item) => item.correct).length} 題`;
  alignToQuiz();
}

function buildFeedback(question, selected, isCorrect) {
  const wrongItems = Object.entries(question.wrongNotes)
    .filter(([option]) => option !== question.answer)
    .map(([option, note]) => `<li><strong>${option}</strong>：${note}</li>`)
    .join("");

  return `
    <h3>${isCorrect ? "答對了" : `答錯了：正確答案是 ${question.answer}（${FORM_LABELS[question.target]}）`}</h3>
    <p><strong>中文：</strong>${question.translation}</p>
    <p><strong>判斷核心：</strong>${question.explanation}</p>
    <p><strong>線索：</strong>${question.cue}</p>
    <div class="wrong-notes">
      <strong>其他選項為什麼不自然</strong>
      <ul>${wrongItems}</ul>
    </div>
  `;
}

function nextQuestion() {
  if (currentIndex >= quiz.length - 1) {
    showResult();
    return;
  }
  currentIndex += 1;
  renderQuestion();
}

function showResult() {
  els.quizPanel.classList.add("hidden");
  els.resultPanel.classList.remove("hidden");

  const correct = answers.filter((item) => item.correct).length;
  const wrong = answers.filter((item) => !item.correct);
  const accuracy = Math.round((correct / answers.length) * 100);
  const weakestType = topKey(countBy(wrong, (item) => item.question.target));
  const weakestTag = topKey(countBy(wrong.flatMap((item) => item.question.tags), (tag) => tag));

  els.resultSummary.innerHTML = `
    <div class="metric">總題數<strong>${answers.length}</strong></div>
    <div class="metric">答對<strong>${correct}</strong></div>
    <div class="metric">正確率<strong>${accuracy}%</strong></div>
    <div class="metric">需複習<strong>${wrong.length}</strong></div>
  `;

  const tips = resultTips(weakestType, weakestTag, wrong.length);
  els.weaknessReport.innerHTML = `
    <h3>${wrong.length ? "最需要加強的地方" : "狀態很好"}</h3>
    <p>${wrong.length ? `這輪最容易混淆的是「${FORM_LABELS[weakestType]}」，語境標籤偏向「${weakestTag}」。` : "這輪沒有答錯。下一輪可切到模擬考模式，降低提示依賴。"}</p>
    <ul>${tips.map((tip) => `<li>${tip}</li>`).join("")}</ul>
  `;
  window.scrollTo({ top: els.resultPanel.offsetTop - 8, behavior: "smooth" });
}

function resultTips(type, tag, wrongCount) {
  if (!wrongCount) {
    return ["改用模擬考模式練習，先不看線索再答。", "答完後重讀錯項說明，確認自己不是靠直覺猜中。"];
  }

  const typeTips = {
    active: "主動題通常有「自ら」「あえて」「判断して」等主體性線索，看到這些先排除被迫。",
    passive: "被動題常見物作主語、評價來源、受害結果。問自己：主語是不是承受別人的動作？",
    causative: "使役題不一定是強迫，也常表示允許、安排、訓練、促成。看誰在控制情境。",
    causativePassive: "使役被動題重點是主語實際做了動作，但不是出於自願，常伴隨不滿、制度、空氣壓力。",
  };

  return [
    typeTips[type],
    `遇到「${tag}」類題目時，不要先看動詞形狀，先判斷句中誰控制局面、誰實際做動作、誰受影響。`,
    "N1 題常用抽象語境包裝基本關係，答案通常藏在讓步、原因、評價來源或不本意結果裡。",
  ].filter(Boolean);
}

function countBy(items, getter) {
  return items.reduce((acc, item) => {
    const key = getter(item);
    if (key) acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});
}

function topKey(counts) {
  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || "";
}

function resetPractice() {
  els.quizPanel.classList.add("hidden");
  els.resultPanel.classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function alignToQuiz() {
  window.requestAnimationFrame(() => {
    els.quizPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

els.form.addEventListener("submit", startQuiz);
els.cueButton.addEventListener("click", () => {
  els.questionCue.classList.remove("hidden");
  els.cueButton.classList.add("hidden");
});
els.nextButton.addEventListener("click", nextQuestion);
els.restartButton.addEventListener("click", resetPractice);
els.againButton.addEventListener("click", startQuiz);

els.questionTotal.textContent = QUESTION_BANK.length;
