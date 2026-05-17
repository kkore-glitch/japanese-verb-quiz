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
  identify: "判斷型態",
  transform: "選出變化",
  meaning: "判斷語感",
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
  ["書く", "かく", "寫", "godan"],
  ["聞く", "きく", "聽、問", "godan"],
  ["歩く", "あるく", "走路", "godan"],
  ["働く", "はたらく", "工作", "godan"],
  ["泳ぐ", "およぐ", "游泳", "godan"],
  ["急ぐ", "いそぐ", "趕急", "godan"],
  ["話す", "はなす", "說話", "godan"],
  ["探す", "さがす", "尋找", "godan"],
  ["待つ", "まつ", "等待", "godan"],
  ["立つ", "たつ", "站立", "godan"],
  ["死ぬ", "しぬ", "死亡", "godan"],
  ["遊ぶ", "あそぶ", "玩", "godan"],
  ["呼ぶ", "よぶ", "叫、邀請", "godan"],
  ["読む", "よむ", "讀", "godan"],
  ["飲む", "のむ", "喝", "godan"],
  ["買う", "かう", "買", "godan"],
  ["使う", "つかう", "使用", "godan"],
  ["歌う", "うたう", "唱歌", "godan"],
  ["売る", "うる", "賣", "godan"],
  ["走る", "はしる", "跑", "godan"],
  ["帰る", "かえる", "回去", "godan"],
  ["切る", "きる", "切", "godan"],
  ["見る", "みる", "看", "ichidan"],
  ["食べる", "たべる", "吃", "ichidan"],
  ["起きる", "おきる", "起床", "ichidan"],
  ["寝る", "ねる", "睡覺", "ichidan"],
  ["教える", "おしえる", "教", "ichidan"],
  ["考える", "かんがえる", "思考", "ichidan"],
  ["開ける", "あける", "打開", "ichidan"],
  ["閉める", "しめる", "關上", "ichidan"],
  ["借りる", "かりる", "借入", "ichidan"],
  ["信じる", "しんじる", "相信", "ichidan"],
  ["捨てる", "すてる", "丟掉", "ichidan"],
  ["決める", "きめる", "決定", "ichidan"],
  ["する", "する", "做", "irregular"],
  ["勉強する", "べんきょうする", "讀書", "irregular"],
  ["運動する", "うんどうする", "運動", "irregular"],
  ["予約する", "よやくする", "預約", "irregular"],
  ["来る", "くる", "來", "irregular"],
  ["連れて来る", "つれてくる", "帶來", "irregular"],
].map(([dictionary, reading, meaning, group]) => buildVerb(dictionary, reading, meaning, group));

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

function buildVerb(dictionary, reading, meaning, group) {
  const forms = conjugate(dictionary, group);
  return {
    id: dictionary,
    dictionary,
    reading,
    meaning,
    group,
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
  const modes = getChecked("modes");
  if (!groups.length || !modes.length) {
    window.alert("至少選一種動詞類型和一種題型。");
    return;
  }

  const count = Math.min(60, Math.max(5, Number(els.questionCount.value) || 12));
  els.questionCount.value = count;
  const pool = VERBS.filter((verb) => groups.includes(verb.group));
  quiz = createQuiz(pool, modes, count);
  currentIndex = 0;
  answers = [];
  els.quizPanel.classList.remove("hidden");
  els.resultPanel.classList.add("hidden");
  renderQuestion();
  window.scrollTo({ top: els.quizPanel.offsetTop - 8, behavior: "smooth" });
}

function createQuiz(pool, modes, count) {
  const orderedVerbs = shuffle(pool);
  const questions = [];
  for (let i = 0; i < count; i += 1) {
    const verb = orderedVerbs[i % orderedVerbs.length];
    const mode = modes[i % modes.length];
    questions.push(buildQuestion(verb, mode, pool, i));
  }
  return shuffle(questions);
}

function buildQuestion(verb, mode, pool, index) {
  if (mode === "identify") return identifyQuestion(verb, index);
  if (mode === "transform") return transformQuestion(verb, pool, index);
  return meaningQuestion(verb, index);
}

function identifyQuestion(verb, index) {
  const target = choice(["active", "passive", "causative", "causativePassive"]);
  return {
    id: `${verb.id}-${index}-identify`,
    verb,
    mode: "identify",
    target,
    prompt: `「${verb.forms[target]}」是哪一種型態？`,
    hint: `${verb.dictionary}（${verb.reading}）：${verb.meaning}`,
    options: shuffle(["active", "passive", "causative", "causativePassive"]).map((key) => ({
      key,
      label: FORM_LABELS[key],
    })),
    correct: target,
  };
}

function transformQuestion(verb, pool, index) {
  const target = choice(["passive", "causative", "causativePassive"]);
  const distractors = shuffle(pool)
    .filter((item) => item.id !== verb.id)
    .flatMap((item) => [item.forms[target], item.forms.passive, item.forms.causative, item.forms.causativePassive])
    .filter((form) => form !== verb.forms[target]);
  const options = unique([verb.forms[target], ...distractors]).slice(0, 4);
  return {
    id: `${verb.id}-${index}-transform`,
    verb,
    mode: "transform",
    target,
    prompt: `請選出「${verb.dictionary}」的${FORM_LABELS[target]}形。`,
    hint: `${GROUP_LABELS[verb.group]}動詞，意思：${verb.meaning}`,
    options: shuffle(options).map((label) => ({ key: label, label })),
    correct: verb.forms[target],
  };
}

function meaningQuestion(verb, index) {
  const target = choice(["passive", "causative", "causativePassive"]);
  const meanings = {
    passive: `被別人${verb.meaning}`,
    causative: `讓某人${verb.meaning}`,
    causativePassive: `被迫${verb.meaning}`,
  };
  return {
    id: `${verb.id}-${index}-meaning`,
    verb,
    mode: "meaning",
    target,
    prompt: `「${verb.forms[target]}」最接近哪一種語感？`,
    hint: `${verb.dictionary}（${verb.reading}）`,
    options: shuffle(["passive", "causative", "causativePassive", "active"]).map((key) => ({
      key,
      label: key === "active" ? `自己主動${verb.meaning}` : meanings[key],
    })),
    correct: target,
  };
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
  const title = isCorrect ? "答對了" : `答錯了：正確答案是 ${correctLabel}`;
  const targetRule = verb.rules[question.target] || verb.rules.tip;
  return `
    <h3>${title}</h3>
    ${isCorrect ? `<p>你選的是「${correctLabel}」。</p>` : `<p>你選了「${selectedLabel}」。</p>`}
    <p><strong>拆解：</strong>${verb.dictionary} -> ${verb.forms[question.target]}，${targetRule}</p>
    <p><strong>辨識技巧：</strong>${verb.rules.tip}</p>
    <p><strong>四型對照：</strong>主動 ${verb.forms.active} / 被動 ${verb.forms.passive} / 使役 ${verb.forms.causative} / 使役被動 ${verb.forms.causativePassive}</p>
  `;
}

function answerLabel(question, key) {
  if (question.mode === "transform") return key;
  if (FORM_LABELS[key]) return FORM_LABELS[key];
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
els.nextButton.addEventListener("click", nextQuestion);
els.restartButton.addEventListener("click", resetPractice);
els.againButton.addEventListener("click", startQuiz);
els.tableSearch.addEventListener("input", (event) => renderTable(event.target.value));

els.verbCount.textContent = VERBS.length;
renderTable();
