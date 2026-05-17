const FORM_LABELS = {
  active: "主動",
  passive: "被動",
  causative: "使役",
  causativePassive: "使役被動",
};

const GROUP_LABELS = {
  godan: "五段",
  ichidan: "一段",
  irregular: "不規則",
};

const MODE_LABELS = {
  cloze: "情境填空",
};

const A_ROW = {
  う: "わ",
  く: "か",
  ぐ: "が",
  す: "さ",
  つ: "た",
  ぬ: "な",
  ぶ: "ば",
  む: "ま",
  る: "ら",
};

const VERBS = [
  ["書く", "かく", "寫", "godan", "手紙を", "寫信"],
  ["聞く", "きく", "聽、問", "godan", "音楽を", "聽音樂"],
  ["歩く", "あるく", "走路", "godan", "駅まで", "走到車站"],
  ["働く", "はたらく", "工作", "godan", "休日も", "假日也工作"],
  ["泳ぐ", "およぐ", "游泳", "godan", "プールで", "在泳池游泳"],
  ["急ぐ", "いそぐ", "趕急", "godan", "駅まで", "趕去車站"],
  ["話す", "はなす", "說話", "godan", "日本語を", "說日文"],
  ["探す", "さがす", "尋找", "godan", "鍵を", "找鑰匙"],
  ["待つ", "まつ", "等待", "godan", "駅前で", "在車站前等待"],
  ["立つ", "たつ", "站立", "godan", "入口に", "站在入口"],
  ["死ぬ", "しぬ", "死亡", "godan", "戦争で", "在戰爭中死去"],
  ["遊ぶ", "あそぶ", "玩", "godan", "公園で", "在公園玩"],
  ["呼ぶ", "よぶ", "叫、邀請", "godan", "名前を", "叫名字"],
  ["読む", "よむ", "讀", "godan", "本を", "讀書"],
  ["飲む", "のむ", "喝", "godan", "薬を", "吃藥"],
  ["買う", "かう", "買", "godan", "新しい靴を", "買新鞋"],
  ["使う", "つかう", "使用", "godan", "この道具を", "使用這個工具"],
  ["歌う", "うたう", "唱歌", "godan", "歌を", "唱歌"],
  ["売る", "うる", "賣", "godan", "古い本を", "賣舊書"],
  ["走る", "はしる", "跑", "godan", "校庭を", "在操場跑"],
  ["帰る", "かえる", "回去", "godan", "先に", "先回去"],
  ["切る", "きる", "切", "godan", "野菜を", "切蔬菜"],
  ["見る", "みる", "看", "ichidan", "映画を", "看電影"],
  ["食べる", "たべる", "吃", "ichidan", "朝ご飯を", "吃早餐"],
  ["起きる", "おきる", "起床", "ichidan", "朝六時に", "早上六點起床"],
  ["寝る", "ねる", "睡覺", "ichidan", "早く", "早點睡"],
  ["教える", "おしえる", "教", "ichidan", "文法を", "教文法"],
  ["考える", "かんがえる", "思考", "ichidan", "解決方法を", "思考解決方法"],
  ["開ける", "あける", "打開", "ichidan", "窓を", "打開窗戶"],
  ["閉める", "しめる", "關上", "ichidan", "ドアを", "關門"],
  ["借りる", "かりる", "借入", "ichidan", "お金を", "借錢"],
  ["信じる", "しんじる", "相信", "ichidan", "友だちの話を", "相信朋友的話"],
  ["捨てる", "すてる", "丟掉", "ichidan", "古い服を", "丟掉舊衣服"],
  ["決める", "きめる", "決定", "ichidan", "予定を", "決定行程"],
  ["する", "する", "做", "irregular", "掃除を", "打掃"],
  ["勉強する", "べんきょうする", "讀書", "irregular", "漢字を", "讀漢字"],
  ["運動する", "うんどうする", "運動", "irregular", "毎朝", "每天早上運動"],
  ["予約する", "よやくする", "預約", "irregular", "レストランを", "預約餐廳"],
  ["来る", "くる", "來", "irregular", "学校へ", "來學校"],
  ["連れて来る", "つれてくる", "帶來", "irregular", "弟を", "帶弟弟來"],
].map(([dictionary, reading, meaning, group, phrase, action]) => buildVerb(dictionary, reading, meaning, group, phrase, action));

let quiz = [];
let currentIndex = 0;
let answers = [];
let currentQuestion = null;

const els = {
  verbCount: document.querySelector("#verb-count"),
  form: document.querySelector("#settings-form"),
  questionCount: document.querySelector("#question-count"),
  quizPanel: document.querySelector("#quiz-panel"),
  resultPanel: document.querySelector("#result-panel"),
  progressLabel: document.querySelector("#progress-label"),
  scoreLabel: document.querySelector("#score-label"),
  progressBar: document.querySelector("#progress-bar"),
  modeTag: document.querySelector("#mode-tag"),
  groupTag: document.querySelector("#group-tag"),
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
  tableBody: document.querySelector("#verb-table"),
  tableSearch: document.querySelector("#table-search"),
};

function buildVerb(dictionary, reading, meaning, group, phrase, action) {
  const forms = conjugate(dictionary, group);
  return {
    id: dictionary,
    dictionary,
    reading,
    meaning,
    group,
    phrase,
    action,
    passiveTopic: phrase.endsWith("を") ? `${phrase.slice(0, -1)}は` : null,
    forms,
    rules: buildRules(dictionary, group),
  };
}

function conjugate(dictionary, group) {
  if (group === "ichidan") {
    const stem = dictionary.slice(0, -1);
    return {
      active: dictionary,
      passive: `${stem}られる`,
      causative: `${stem}させる`,
      causativePassive: `${stem}させられる`,
    };
  }

  if (group === "irregular") {
    if (dictionary.endsWith("来る")) {
      const base = dictionary.slice(0, -2);
      return {
        active: dictionary,
        passive: `${base}来られる`,
        causative: `${base}来させる`,
        causativePassive: `${base}来させられる`,
      };
    }
    const base = dictionary.slice(0, -2);
    return {
      active: dictionary,
      passive: `${base}される`,
      causative: `${base}させる`,
      causativePassive: `${base}させられる`,
    };
  }

  const last = dictionary.slice(-1);
  const stem = dictionary.slice(0, -1) + A_ROW[last];
  const longCausativePassive = `${stem}せられる`;
  return {
    active: dictionary,
    passive: `${stem}れる`,
    causative: `${stem}せる`,
    causativePassive: last === "す" ? longCausativePassive : `${stem}される`,
  };
}

function buildRules(dictionary, group) {
  if (group === "ichidan") {
    return {
      passive: "一段動詞去掉「る」加「られる」。語感是「被別人做」。",
      causative: "一段動詞去掉「る」加「させる」。語感是「讓某人做」。",
      causativePassive: "一段動詞去掉「る」加「させられる」。語感是「被迫做」。",
      tip: "看到「させられる」通常就是使役被動，不要只看到「られる」就判成被動。",
    };
  }
  if (group === "irregular") {
    if (dictionary.endsWith("来る")) {
      return {
        passive: "「来る」變「来られる」。讀音常是「こられる」。",
        causative: "「来る」變「来させる」。讀音常是「こさせる」。",
        causativePassive: "「来る」變「来させられる」。讀音常是「こさせられる」。",
        tip: "來る系列要整組記，字面看起來相似但讀音會變成「こ」。",
      };
    }
    return {
      passive: "「する」變「される」。複合動詞如「勉強する」變「勉強される」。",
      causative: "「する」變「させる」。複合動詞如「予約する」變「予約させる」。",
      causativePassive: "「する」變「させられる」。這是很典型的使役被動形。",
      tip: "する系列只要抓住 される／させる／させられる 三組形狀。",
    };
  }
  return {
    passive: "五段動詞把最後一音換成「あ段」再加「れる」。例：書く -> 書かれる。",
    causative: "五段動詞把最後一音換成「あ段」再加「せる」。例：書く -> 書かせる。",
    causativePassive: "五段使役被動常用縮約形「あ段 + される」。但「す」結尾多用「させられる」。",
    tip: "五段先找字尾，再把它拉到「あ段」；う 要變 わ，不是 あ。",
  };
}

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function choice(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function unique(items) {
  return [...new Set(items)];
}

function getChecked(name) {
  return [...document.querySelectorAll(`input[name="${name}"]:checked`)].map((input) => input.value);
}

function startQuiz(event) {
  event.preventDefault();
  const groups = getChecked("groups");
  if (!groups.length) {
    window.alert("至少選一種動詞類型。");
    return;
  }

  const count = Math.min(60, Math.max(5, Number(els.questionCount.value) || 12));
  els.questionCount.value = count;
  const pool = VERBS.filter((verb) => groups.includes(verb.group));
  quiz = createQuiz(pool, count);
  currentIndex = 0;
  answers = [];
  els.quizPanel.classList.remove("hidden");
  els.resultPanel.classList.add("hidden");
  renderQuestion();
  window.scrollTo({ top: els.quizPanel.offsetTop - 8, behavior: "smooth" });
}

function createQuiz(pool, count) {
  const orderedVerbs = shuffle(pool);
  const targetOrder = shuffle(["active", "passive", "causative", "causativePassive"]);
  const questions = [];
  for (let i = 0; i < count; i += 1) {
    const verb = orderedVerbs[i % orderedVerbs.length];
    const target = targetOrder[i % targetOrder.length];
    questions.push(clozeQuestion(verb, target, i));
  }
  return shuffle(questions);
}

function clozeQuestion(verb, target, index) {
  const context = buildContext(verb, target);
  return {
    id: `${verb.id}-${index}-cloze`,
    verb,
    mode: "cloze",
    target,
    prompt: context.sentence,
    hint: context.translation,
    cue: context.cue,
    explanation: context.explanation,
    options: shuffle(["active", "passive", "causative", "causativePassive"]).map((key) => ({
      key,
      label: verb.forms[key],
    })),
    correct: target,
  };
}

function buildContext(verb, target) {
  const actor = choice(["田中さん", "妹", "学生", "部長", "子ども"]);
  const other = choice(["先生", "母", "友だち", "先輩", "店長"]);
  const action = verb.action;
  const passiveSentence = verb.passiveTopic
    ? `${verb.passiveTopic}${other}に ___。`
    : `${actor}は${other}に${verb.phrase} ___。`;
  const passiveTranslation = verb.passiveTopic
    ? `${verb.passiveTopic.slice(0, -1)}被${other}${verb.meaning}。`
    : `${actor}因為${other}${action}而受到影響。`;
  const contexts = {
    active: [
      {
        sentence: `週末、${actor}は自分で${verb.phrase} ___。`,
        translation: `${actor}自己主動${action}。`,
        cue: "線索：自分で，表示動作者自己做。",
        explanation: "句子沒有「被誰做」、也沒有「讓誰做」或「被迫」的意思，所以用主動形。",
      },
      {
        sentence: `授業のあと、${actor}はよく${verb.phrase} ___。`,
        translation: `${actor}課後常常主動${action}。`,
        cue: "線索：主語自己進行習慣動作。",
        explanation: "主語是動作的發出者，情境不是受害或命令，因此選主動。",
      },
    ],
    passive: [
      {
        sentence: passiveSentence,
        translation: passiveTranslation,
        cue: "線索：A は B に，A 是承受動作的人。",
        explanation: "「に」前面的人是動作來源，主語承受動作，所以要用被動形。",
      },
      {
        sentence: verb.passiveTopic ? `会議で、${verb.passiveTopic}みんなに ___。` : `会議で、${actor}はみんなに${verb.phrase} ___。`,
        translation: verb.passiveTopic ? `在會議上，${verb.passiveTopic.slice(0, -1)}被大家${verb.meaning}。` : `在會議上，${actor}因為大家${action}而受到影響。`,
        cue: "線索：みんなに，表示被大家如此對待。",
        explanation: "主語不是主動做，而是被其他人對待，應選被動。",
      },
    ],
    causative: [
      {
        sentence: `${other}は${actor}に${verb.phrase} ___。`,
        translation: `${other}讓${actor}${action}。`,
        cue: "線索：上位者／他人讓某人做。",
        explanation: "主語安排或要求別人做某動作，語感是「讓做」，所以用使役形。",
      },
      {
        sentence: `${other}は練習のために${actor}に何度も${verb.phrase} ___。`,
        translation: `${other}為了練習，讓${actor}反覆${action}。`,
        cue: "線索：に + 動作者，主語讓對方做。",
        explanation: "真正做動作的是「に」前後提到的人，但主語使其發生，所以是使役。",
      },
    ],
    causativePassive: [
      {
        sentence: `${actor}は${other}に${verb.phrase} ___。`,
        translation: `${actor}被${other}要求，不得不${action}。`,
        cue: "線索：被迫／不得不，主語不情願地做。",
        explanation: "主語最後有做動作，但原因是別人逼他做，這是使役被動。",
      },
      {
        sentence: `忙しいのに、${actor}は${other}に${verb.phrase} ___。`,
        translation: `明明很忙，${actor}還是被${other}逼著${action}。`,
        cue: "線索：忙しいのに，帶有不情願和被要求的感覺。",
        explanation: "不是單純被動，因為主語實際做了動作；不是單純使役，因為主語是被迫的一方。",
      },
    ],
  };
  return choice(contexts[target]);
}

function renderQuestion() {
  currentQuestion = quiz[currentIndex];
  const correctCount = answers.filter((item) => item.correct).length;
  els.progressLabel.textContent = `第 ${currentIndex + 1} 題 / ${quiz.length}`;
  els.scoreLabel.textContent = `答對 ${correctCount} 題`;
  els.progressBar.style.width = `${(currentIndex / quiz.length) * 100}%`;
  els.modeTag.textContent = MODE_LABELS[currentQuestion.mode];
  els.groupTag.textContent = GROUP_LABELS[currentQuestion.verb.group];
  els.questionText.textContent = currentQuestion.prompt;
  els.questionHint.textContent = currentQuestion.hint;
  els.questionCue.textContent = currentQuestion.cue;
  els.questionCue.classList.add("hidden");
  els.cueButton.classList.remove("hidden");
  els.cueButton.textContent = "顯示線索";
  els.feedback.classList.add("hidden");
  els.feedback.classList.remove("wrong");
  els.nextButton.classList.add("hidden");
  els.options.innerHTML = "";

  currentQuestion.options.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option";
    button.textContent = option.label;
    button.dataset.key = option.key;
    button.addEventListener("click", () => answerQuestion(option.key));
    els.options.append(button);
  });
}

function answerQuestion(selected) {
  const isCorrect = selected === currentQuestion.correct;
  answers.push({
    question: currentQuestion,
    selected,
    correct: isCorrect,
  });

  [...els.options.children].forEach((button) => {
    button.disabled = true;
    if (button.dataset.key === currentQuestion.correct) button.classList.add("correct");
    if (button.dataset.key === selected && !isCorrect) button.classList.add("wrong");
  });

  els.feedback.innerHTML = buildFeedback(currentQuestion, selected, isCorrect);
  els.feedback.classList.toggle("wrong", !isCorrect);
  els.feedback.classList.remove("hidden");
  els.nextButton.textContent = currentIndex === quiz.length - 1 ? "看分析" : "下一題";
  els.nextButton.classList.remove("hidden");
  els.progressBar.style.width = `${((currentIndex + 1) / quiz.length) * 100}%`;
  els.scoreLabel.textContent = `答對 ${answers.filter((item) => item.correct).length} 題`;
}

function buildFeedback(question, selected, isCorrect) {
  const verb = question.verb;
  const correctLabel = answerLabel(question, question.correct);
  const selectedLabel = answerLabel(question, selected);
  const title = isCorrect ? "答對了" : `答錯了：正確答案是 ${verb.forms[question.target]}（${FORM_LABELS[question.target]}）`;
  const targetRule = verb.rules[question.target] || verb.rules.tip;
  return `
    <h3>${title}</h3>
    ${isCorrect ? `<p>你選的是「${correctLabel}」。</p>` : `<p>你選了「${selectedLabel}」。</p>`}
    <p><strong>情境判斷：</strong>${question.explanation}</p>
    <p><strong>拆解：</strong>${verb.dictionary} -> ${verb.forms[question.target]}，${targetRule}</p>
    <p><strong>辨識技巧：</strong>${verb.rules.tip}</p>
    <p><strong>四型對照：</strong>主動 ${verb.forms.active} / 被動 ${verb.forms.passive} / 使役 ${verb.forms.causative} / 使役被動 ${verb.forms.causativePassive}</p>
  `;
}

function answerLabel(question, key) {
  if (FORM_LABELS[key]) return `${question.verb.forms[key]}（${FORM_LABELS[key]}）`;
  const found = question.options.find((option) => option.key === key);
  return found ? found.label : key;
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
  const accuracy = Math.round((correct / answers.length) * 100);
  const wrong = answers.filter((item) => !item.correct);
  const byTarget = countBy(wrong, (item) => item.question.target);
  const byGroup = countBy(wrong, (item) => item.question.verb.group);
  const weakestTarget = topKey(byTarget);
  const weakestGroup = topKey(byGroup);

  els.resultSummary.innerHTML = `
    <div class="metric">總題數<strong>${answers.length}</strong></div>
    <div class="metric">答對<strong>${correct}</strong></div>
    <div class="metric">正確率<strong>${accuracy}%</strong></div>
    <div class="metric">需複習<strong>${wrong.length}</strong></div>
  `;

  const tips = resultTips(weakestTarget, weakestGroup, wrong);
  els.weaknessReport.innerHTML = `
    <h3>${wrong.length ? "最需要加強的地方" : "狀態很好"}</h3>
    <p>${wrong.length ? `本輪最常錯在「${FORM_LABELS[weakestTarget]}」${weakestGroup ? `與「${GROUP_LABELS[weakestGroup]}動詞」` : ""}。` : "這輪沒有答錯，可以增加題數或只練使役被動。"}
    </p>
    <ul>${tips.map((tip) => `<li>${tip}</li>`).join("")}</ul>
  `;
  window.scrollTo({ top: els.resultPanel.offsetTop - 8, behavior: "smooth" });
}

function countBy(items, getter) {
  return items.reduce((acc, item) => {
    const key = getter(item);
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});
}

function topKey(counts) {
  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || "";
}

function resultTips(target, group, wrong) {
  if (!wrong.length) {
    return [
      "下一輪可以把題數調到 25 題以上，測試是否真的穩定。",
      "遇到長形如「させられる」時仍要慢慢拆，不要只憑尾巴猜。",
    ];
  }

  const tips = {
    passive: "被動的核心是「被做」：五段是「あ段 + れる」，一段是「去る + られる」。",
    causative: "使役的核心是「讓做」：五段是「あ段 + せる」，一段是「去る + させる」。",
    causativePassive: "使役被動的核心是「被迫做」：看到「させられる」或五段縮約「される」要特別停一下。",
    active: "主動形通常就是辭書形；如果題目沒有被迫、被做、讓做的語感，先別過度變化。",
  };
  const groupTips = {
    godan: "五段先看最後一個假名，再換成「あ段」；「買う」這類要變「買わ」，不是「買あ」。",
    ichidan: "一段動詞先去掉「る」，再接固定尾巴；這比五段單純，但容易和可能形混在一起。",
    irregular: "不規則建議整組背：する -> される／させる／させられる，来る -> 来られる／来させる／来させられる。",
  };
  return [tips[target], groupTips[group], "做題時先問自己：句子是「被做」、「讓做」、還是「被迫做」；語感判斷先於字尾判斷。"].filter(Boolean);
}

function renderTable(filter = "") {
  const query = filter.trim().toLowerCase();
  els.tableBody.innerHTML = "";
  VERBS.filter((verb) => matchesVerb(verb, query)).forEach((verb) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><div class="verb-main">${verb.dictionary}</div><div class="reading">${verb.reading}</div></td>
      <td>${verb.meaning}</td>
      <td>${GROUP_LABELS[verb.group]}</td>
      <td>${verb.forms.active}</td>
      <td>${verb.forms.passive}</td>
      <td>${verb.forms.causative}</td>
      <td>${verb.forms.causativePassive}</td>
    `;
    row.addEventListener("click", () => toggleDetails(row, verb));
    els.tableBody.append(row);
  });
}

function matchesVerb(verb, query) {
  if (!query) return true;
  return [
    verb.dictionary,
    verb.reading,
    verb.meaning,
    GROUP_LABELS[verb.group],
    verb.group,
    ...Object.values(FORM_LABELS),
    ...Object.values(verb.forms),
  ].some((text) => text.toLowerCase().includes(query));
}

function toggleDetails(row, verb) {
  const next = row.nextElementSibling;
  if (next?.classList.contains("details-row")) {
    next.remove();
    return;
  }
  document.querySelectorAll(".details-row").forEach((item) => item.remove());
  const detail = document.createElement("tr");
  detail.className = "details-row";
  detail.innerHTML = `
    <td colspan="7">
      <div class="rule-grid">
        <div><strong>被動</strong><br>${verb.rules.passive}</div>
        <div><strong>使役</strong><br>${verb.rules.causative}</div>
        <div><strong>使役被動</strong><br>${verb.rules.causativePassive}</div>
        <div><strong>技巧</strong><br>${verb.rules.tip}</div>
      </div>
    </td>
  `;
  row.after(detail);
}

function resetPractice() {
  els.quizPanel.classList.add("hidden");
  els.resultPanel.classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

els.form.addEventListener("submit", startQuiz);
els.cueButton.addEventListener("click", () => {
  els.questionCue.classList.remove("hidden");
  els.cueButton.classList.add("hidden");
});
els.nextButton.addEventListener("click", nextQuestion);
els.restartButton.addEventListener("click", resetPractice);
els.againButton.addEventListener("click", startQuiz);
els.tableSearch.addEventListener("input", (event) => renderTable(event.target.value));

els.verbCount.textContent = VERBS.length;
renderTable();
