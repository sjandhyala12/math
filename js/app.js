/* Math Practice app — view rendering + quiz engine.
   Views: home, concept (level list), study, session (practice/quiz), results, dashboard. */

(() => {
  const app = document.getElementById("app");

  const CONCEPTS = [
    {
      id: "ratio-proportion",
      name: "Ratio & Proportion",
      desc: "Ratios, unit rates, solving proportions, proportional relationships, and real-world applications.",
      available: true
    },
    { id: "exponents", name: "Exponents", desc: "Powers, exponent rules, negative exponents, scientific notation, and exponential growth.", available: true },
    { id: "probability", name: "Probability", desc: "Simple events, complements, experimental probability, compound and dependent events.", available: true }
  ];

  const LEVEL_NAMES = {
    "ratio-proportion": ["Ratio Basics", "Rates & Unit Rates", "Solving Proportions", "Proportional Relationships", "Advanced Applications", "Advanced I", "Advanced II"],
    "exponents": ["Exponent Basics", "Product & Quotient Rules", "Power, Zero & Negative Exponents", "Scientific Notation", "Growth & Applications", "Advanced I", "Advanced II"],
    "probability": ["Probability Basics", "Complements & 'Or' Events", "Experimental Probability", "Compound Events", "Dependent Events & Counting", "Advanced I", "Advanced II"]
  };
  const SHORT_NAMES = {
    "ratio-proportion": ["Basics", "Unit Rates", "Proportions", "Prop. Rel.", "Applications", "Advanced I", "Advanced II"],
    "exponents": ["Basics", "Mult. & Div.", "Power Rules", "Sci. Notation", "Growth", "Advanced I", "Advanced II"],
    "probability": ["Basics", "Complements", "Experimental", "Compound", "Dependent", "Advanced I", "Advanced II"]
  };
  const maxLevel = (conceptId) => LEVEL_NAMES[conceptId].length;
  const levelPassed = (st, lv) => st.attempts.some((a) => a.level === lv && a.mode === "quiz" && a.score >= a.passScore);
  const factCost = () => (CONFIG.rewards && CONFIG.rewards.factCost) || 5;
  const pointsBalance = () => Store.totalPointsEarned() - Store.rewardsState().unlocked.length * factCost();
  const passedCount = (cId, st) => Array.from({ length: maxLevel(cId) }, (_, i) => i + 1).filter((lv) => levelPassed(st, lv)).length;

  let CONFIG = null;
  let FIXED = null;
  let FACTS = [];

  /* ---------- Utilities ---------- */

  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  function renderMath() {
    if (window.renderMathInElement) {
      renderMathInElement(app, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }
  }

  function setNav(active) {
    document.querySelectorAll(".navlink").forEach((b) => {
      b.classList.toggle("active", b.dataset.nav === active);
    });
    const chip = document.getElementById("pointsChip");
    if (chip && CONFIG) chip.textContent = `★ ${pointsBalance()}`;
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /** Parse a numeric answer: allows "1.5", "3/4", "$1.50", "1,200". */
  function parseNumeric(str) {
    const s = String(str).trim().replace(/[$,\s]/g, "");
    if (!s) return NaN;
    const frac = s.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
    if (frac) {
      const d = parseFloat(frac[2]);
      return d === 0 ? NaN : parseFloat(frac[1]) / d;
    }
    return parseFloat(s);
  }

  /* ---------- Question assembly ---------- */

  function buildQuestionSet(conceptId, level, mode) {
    const n = CONFIG.quizLength;
    const conceptData = FIXED[conceptId] || { levels: {} };
    const levelData = conceptData.levels[String(level)] || { questions: [] };
    const fixedPool = shuffle(levelData.questions);
    let qs;
    if (levelData.fixedOnly || CONFIG.questionSource === "fixed") {
      qs = fixedPool.slice(0, n);
      if (!levelData.fixedOnly && qs.length < n) qs = qs.concat(Gen.generate(conceptId, level, n - qs.length));
    } else {
      const nFixed = Math.min(CONFIG.fixedPerQuiz, fixedPool.length, n);
      qs = fixedPool.slice(0, nFixed).concat(Gen.generate(conceptId, level, n - nFixed));
    }
    return shuffle(qs);
  }

  /* ---------- Views ---------- */

  function viewHome() {
    setNav("home");
    const cards = CONCEPTS.map((c) => {
      if (!c.available) {
        return `<div class="card concept-card locked">
          <h3>${c.name}</h3><p>${c.desc}</p>
          <span class="badge-soon">Coming soon</span>
        </div>`;
      }
      const st = Store.conceptState(c.id);
      const passed = passedCount(c.id, st);
      return `<div class="card concept-card">
        <h3>${c.name}</h3><p>${c.desc}</p>
        <span class="progress-pill">${passed} of ${maxLevel(c.id)} levels passed</span>
        <button class="btn primary" data-nav="concept" data-concept="${c.id}">Open</button>
      </div>`;
    }).join("");

    app.innerHTML = `
      <div class="eyebrow">7th Grade Math</div>
      <h1 class="page-title">Pick a concept</h1>
      <p class="page-sub">Each concept builds from basics through advanced applications, topped by two AMC 8–style challenge levels. Read the study guide, practice with hints, then take the quiz — a perfect 10/10 marks the level as passed.</p>
      <div class="concept-grid">${cards}</div>`;
    renderMath();
  }

  function viewConcept(conceptId) {
    setNav("home");
    const concept = CONCEPTS.find((c) => c.id === conceptId);
    const st = Store.conceptState(conceptId);
    const names = LEVEL_NAMES[conceptId];

    const rows = names.map((name, i) => {
      const lv = i + 1;
      const passed = levelPassed(st, lv);
      const attempts = st.attempts.filter((a) => a.level === lv && a.mode === "quiz");
      const best = attempts.length ? Math.max(...attempts.map((a) => a.score)) : null;
      const status = passed
        ? "Passed ✓"
        : best !== null
          ? `Best quiz score: ${best}/${CONFIG.quizLength}`
          : "Not attempted yet";
      return `<div class="card level-row">
        <div class="lv-num">${lv}</div>
        <div class="lv-info">
          <h3>${name}</h3>
          <div class="lv-status">${status}</div>
        </div>
        <div class="lv-actions">
          <button class="btn subtle small" data-nav="study" data-concept="${conceptId}" data-level="${lv}">Study guide</button>
          <button class="btn small" data-nav="session" data-mode="practice" data-concept="${conceptId}" data-level="${lv}">Practice</button>
          <button class="btn primary small" data-nav="session" data-mode="quiz" data-concept="${conceptId}" data-level="${lv}">Take quiz</button>
        </div>
      </div>`;
    }).join("");

    app.innerHTML = `
      <button class="back-link" data-nav="home">← All concepts</button>
      <div class="eyebrow">Concept</div>
      <h1 class="page-title">${concept.name}</h1>
      <p class="page-sub">Pick any level — they run from basics to competition-style challenges. Practice mode gives hints and instant feedback; quizzes are scored at the end and a perfect ${CONFIG.passScore}/${CONFIG.quizLength} marks the level as passed.</p>
      <div class="level-list">${rows}</div>`;
    renderMath();
  }

  function viewStudy(conceptId, level) {
    setNav("home");
    const guide = STUDY_GUIDE[conceptId][level];
    app.innerHTML = `
      <button class="back-link" data-nav="concept" data-concept="${conceptId}">← Back to levels</button>
      <div class="eyebrow">Study guide · Level ${level}</div>
      <h1 class="page-title">${guide.name}</h1>
      <div class="card study-body">${guide.html}</div>
      <div class="study-footer">
        <button class="btn" data-nav="session" data-mode="practice" data-concept="${conceptId}" data-level="${level}">Practice with hints</button>
        <button class="btn primary" data-nav="session" data-mode="quiz" data-concept="${conceptId}" data-level="${level}">Take the quiz</button>
      </div>`;
    renderMath();
  }

  /* ---------- Quiz / practice session ---------- */

  const session = {};

  function startSession(conceptId, level, mode) {
    Object.assign(session, {
      conceptId, level: Number(level), mode,
      questions: buildQuestionSet(conceptId, Number(level), mode),
      index: 0,
      answers: [],      // {given, correct, timeSec}
      selected: null,   // mc selection index
      checked: false,   // practice: answer checked
      hintShown: false,
      qStart: 0
    });
    viewQuestion();
  }

  function currentQ() { return session.questions[session.index]; }

  function viewQuestion() {
    setNav("home");
    const q = currentQ();
    const n = session.questions.length;
    const i = session.index;
    const isPractice = session.mode === "practice";
    session.qStart = performance.now();
    session.selected = null;
    session.checked = false;
    session.hintShown = false;

    const body = q.type === "mc"
      ? `<div class="choices">${q.choices.map((c, ci) =>
          `<button class="choice" data-choice="${ci}"><span class="key">${"ABCD"[ci]}</span><span>${c}</span></button>`).join("")}
        </div>`
      : `<div class="numeric-row">
          <input class="numeric-input" id="numAnswer" type="text" inputmode="decimal" placeholder="Your answer" autocomplete="off">
        </div>
        <div class="input-note">Enter a number — decimals (1.5) and fractions (3/4) both work.</div>`;

    app.innerHTML = `
      <div class="quiz-head">
        <div>
          <div class="eyebrow">${isPractice ? "Practice" : "Quiz"} · Level ${session.level} — ${LEVEL_NAMES[session.conceptId][session.level - 1]}</div>
        </div>
        <div class="quiz-meta">Question ${i + 1} of ${n}</div>
      </div>
      <div class="qbar"><div style="width:${(i / n) * 100}%"></div></div>
      <div class="card">
        <div class="q-prompt">${q.prompt}</div>
        ${body}
        <div id="extra"></div>
        <div class="quiz-actions" id="actions"></div>
      </div>`;

    const actions = document.getElementById("actions");
    if (isPractice) {
      actions.innerHTML = `
        ${CONFIG.practiceHints ? `<button class="btn small" id="hintBtn">Show hint</button>` : ""}
        <button class="btn primary" id="checkBtn">Check answer</button>
        <button class="btn" id="quitBtn">End practice</button>`;
      document.getElementById("checkBtn").addEventListener("click", checkPractice);
      const hb = document.getElementById("hintBtn");
      if (hb) hb.addEventListener("click", showHint);
      document.getElementById("quitBtn").addEventListener("click", finishSession);
    } else {
      actions.innerHTML = `<button class="btn primary" id="submitBtn">${i + 1 === n ? "Submit & finish" : "Submit & next"}</button>`;
      document.getElementById("submitBtn").addEventListener("click", submitQuiz);
    }

    // choice selection
    app.querySelectorAll(".choice").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (session.checked) return;
        session.selected = Number(btn.dataset.choice);
        app.querySelectorAll(".choice").forEach((b) => b.classList.toggle("selected", b === btn));
      });
    });

    const num = document.getElementById("numAnswer");
    if (num) {
      num.focus();
      num.addEventListener("keydown", (e) => {
        if (e.key === "Enter") (isPractice ? checkPractice : submitQuiz)();
      });
    }

    renderMath();
  }

  function readAnswer() {
    const q = currentQ();
    if (q.type === "mc") {
      if (session.selected === null) return { valid: false };
      return { valid: true, given: session.selected, correct: session.selected === q.answer };
    }
    const raw = document.getElementById("numAnswer").value;
    const val = parseNumeric(raw);
    if (isNaN(val)) return { valid: false };
    const tol = q.tolerance ?? CONFIG.numericTolerance;
    return { valid: true, given: raw.trim(), correct: Math.abs(val - q.answer) <= tol };
  }

  function flashInvalid() {
    const q = currentQ();
    const extra = document.getElementById("extra");
    extra.innerHTML = `<div class="feedback-box bad"><span class="label">Hold on</span>${q.type === "mc" ? "Pick an answer first." : "Enter a number first."}</div>`;
  }

  function showHint() {
    if (session.hintShown) return;
    session.hintShown = true;
    const q = currentQ();
    const extra = document.getElementById("extra");
    extra.insertAdjacentHTML("beforeend", `<div class="hint-box"><span class="label">Hint</span>${q.hint}</div>`);
    renderMath();
  }

  function recordTime() {
    return (performance.now() - session.qStart) / 1000;
  }

  function checkPractice() {
    if (session.checked) return nextQuestion();
    const res = readAnswer();
    if (!res.valid) { flashInvalid(); renderMath(); return; }
    session.checked = true;
    const q = currentQ();
    session.answers.push({ q, given: res.given, correct: res.correct, timeSec: recordTime() });

    // Visual feedback on choices
    if (q.type === "mc") {
      app.querySelectorAll(".choice").forEach((b, ci) => {
        if (ci === q.answer) b.classList.add("correct");
        else if (ci === res.given && !res.correct) b.classList.add("wrong");
      });
    }
    const extra = document.getElementById("extra");
    extra.insertAdjacentHTML("beforeend", `
      <div class="feedback-box ${res.correct ? "good" : "bad"}">
        <span class="label">${res.correct ? "Correct" : "Not quite"}</span>
        ${q.explanation}
      </div>`);
    const last = session.index + 1 === session.questions.length;
    document.getElementById("checkBtn").textContent = last ? "See results" : "Next question";
    renderMath();
  }

  function submitQuiz() {
    const res = readAnswer();
    if (!res.valid) { flashInvalid(); renderMath(); return; }
    session.answers.push({ q: currentQ(), given: res.given, correct: res.correct, timeSec: recordTime() });
    nextQuestion();
  }

  function nextQuestion() {
    if (session.index + 1 >= session.questions.length) return finishSession();
    session.index++;
    viewQuestion();
  }

  function finishSession() {
    if (!session.answers.length) return viewConcept(session.conceptId);
    const score = session.answers.filter((a) => a.correct).length;
    const total = session.answers.length;
    const times = session.answers.map((a) => a.timeSec);
    const passScore = Math.min(CONFIG.passScore, session.questions.length);

    const attempt = {
      date: new Date().toISOString(),
      level: session.level,
      mode: session.mode,
      score, total,
      passScore,
      pointsEarned: (() => {
        if (session.mode !== "quiz") return 0;
        const R = CONFIG.rewards || {};
        if (score === total && total >= (R.minCorrect ?? 6)) return R.perfectPoints ?? 5;
        if (score >= (R.minCorrect ?? 6)) return R.passPoints ?? 3;
        return 0;
      })(),
      maxLevel: maxLevel(session.conceptId),
      meanSec: Store.mean(times),
      medianSec: Store.median(times),
      times
    };
    Store.recordAttempt(session.conceptId, attempt);
    viewResults(attempt);
  }

  function viewResults(attempt) {
    setNav("home");
    const passed = attempt.mode === "quiz" && attempt.score >= attempt.passScore && attempt.total >= attempt.passScore;
    const isQuiz = attempt.mode === "quiz";
    const st = Store.conceptState(session.conceptId);
    const topLevel = maxLevel(session.conceptId);

    let verdict;
    if (!isQuiz) verdict = `<div class="verdict">Practice complete — nice work.</div>`;
    else if (passed && session.level < topLevel) verdict = `<div class="verdict pass">Perfect score! Level ${session.level} passed — ready for Level ${session.level + 1}?</div>`;
    else if (passed) verdict = `<div class="verdict pass">Perfect score! You've mastered every level of this concept.</div>`;
    else verdict = `<div class="verdict fail">A perfect ${attempt.passScore}/${attempt.total} marks this level as passed. Review the misses below and try again.</div>`;

    const pointsLine = attempt.pointsEarned > 0
      ? `<div class="points-earned">+${attempt.pointsEarned} points earned · <a href="#" data-nav="rewards">spend them on the Rewards page</a></div>`
      : (isQuiz ? `<div class="points-earned muted">Get ${(CONFIG.rewards && CONFIG.rewards.minCorrect) || 6}+ correct on a quiz to earn reward points.</div>` : "");

    const review = session.answers.map((a, i) => {
      const q = a.q;
      const givenText = q.type === "mc"
        ? (typeof a.given === "number" ? q.choices[a.given] : "—")
        : esc(a.given);
      const correctText = q.type === "mc" ? q.choices[q.answer] : `$${q.answerDisplay || q.answer}$`;
      return `<div class="review-item">
        <div class="ri-head">
          <span class="ri-mark ${a.correct ? "good" : "bad"}">${a.correct ? "✓" : "✗"}</span>
          <span class="ri-prompt">${i + 1}. ${q.prompt}</span>
          <span class="ri-time">${Store.fmtSec(a.timeSec)}</span>
        </div>
        <div class="ri-detail">
          Your answer: ${givenText}${a.correct ? "" : ` · Correct answer: ${correctText}`}
          <div class="expl">${q.explanation}</div>
        </div>
      </div>`;
    }).join("");

    app.innerHTML = `
      <button class="back-link" data-nav="concept" data-concept="${session.conceptId}">← Back to levels</button>
      <div class="card score-hero">
        <div class="eyebrow">${isQuiz ? "Quiz" : "Practice"} results · Level ${attempt.level}</div>
        <div class="big">${attempt.score}/${attempt.total}</div>
        ${verdict}
        ${pointsLine}
        <div class="stat-row">
          <div class="stat"><div class="v">${Store.fmtSec(attempt.meanSec)}</div><div class="k">Mean / question</div></div>
          <div class="stat"><div class="v">${Store.fmtSec(attempt.medianSec)}</div><div class="k">Median / question</div></div>
          <div class="stat"><div class="v">${Store.fmtSec(attempt.times.reduce((a, b) => a + b, 0))}</div><div class="k">Total time</div></div>
        </div>
        <div class="quiz-actions" style="justify-content:center; margin-top:26px;">
          <button class="btn" data-nav="session" data-mode="${attempt.mode}" data-concept="${session.conceptId}" data-level="${attempt.level}">Try again</button>
          ${passed && session.level < topLevel ? `<button class="btn primary" data-nav="session" data-mode="quiz" data-concept="${session.conceptId}" data-level="${session.level + 1}">Start Level ${session.level + 1} quiz</button>` : ""}
          ${passed && session.level < topLevel ? `<button class="btn subtle" data-nav="study" data-concept="${session.conceptId}" data-level="${session.level + 1}">Level ${session.level + 1} study guide</button>` : ""}
        </div>
      </div>
      <h2 class="section-title">Question review</h2>
      <div class="card">${review}</div>`;
    renderMath();
  }

  /* ---------- Dashboard ---------- */

  function conceptDashSection(concept) {
    const conceptId = concept.id;
    const st = Store.conceptState(conceptId);
    const quizzes = st.attempts.filter((a) => a.mode === "quiz");
    const levels = Array.from({ length: maxLevel(conceptId) }, (_, i) => i + 1);

    const levelRows = levels.map((lv) => {
      const atts = st.attempts.filter((a) => a.level === lv);
      const qAtts = atts.filter((a) => a.mode === "quiz");
      const allTimes = atts.flatMap((a) => a.times || []);
      const best = qAtts.length ? Math.max(...qAtts.map((a) => a.score)) : null;
      const status = levelPassed(st, lv) ? `<span class="tag pass">Passed</span>`
        : atts.length ? `<span class="tag quiz">In progress</span>`
        : `<span class="tag fail">Not started</span>`;
      return `<tr>
        <td><strong>L${lv}</strong> ${LEVEL_NAMES[conceptId][lv - 1]}</td>
        <td>${status}</td>
        <td>${atts.length}</td>
        <td>${best !== null ? `${best}/${qAtts[0].total}` : "—"}</td>
        <td>${allTimes.length ? Store.fmtSec(Store.mean(allTimes)) : "—"}</td>
        <td>${allTimes.length ? Store.fmtSec(Store.median(allTimes)) : "—"}</td>
      </tr>`;
    }).join("");

    const bars = levels.map((lv) => {
      const qAtts = quizzes.filter((a) => a.level === lv);
      const best = qAtts.length ? Math.max(...qAtts.map((a) => a.score / a.total)) : 0;
      const pct = Math.round(best * 100);
      return `<div class="mini-bar">
        <span>L${lv} · ${SHORT_NAMES[conceptId][lv - 1]}</span>
        <div class="track"><div class="fill" style="width:${pct}%"></div></div>
        <span class="val">${qAtts.length ? `best ${pct}%` : "no quizzes yet"}</span>
      </div>`;
    }).join("");

    return `
      <h2 class="section-title">${concept.name} — ${passedCount(conceptId, st)}/${maxLevel(conceptId)} levels passed · ${quizzes.length} quizzes</h2>
      <div class="card mini-bars" style="margin-bottom:16px;">${bars}</div>
      <div class="card" style="overflow-x:auto;">
        <table class="dash">
          <thead><tr><th>Level</th><th>Status</th><th>Attempts</th><th>Best quiz</th><th>Mean time/q</th><th>Median time/q</th></tr></thead>
          <tbody>${levelRows}</tbody>
        </table>
      </div>`;
  }

  function viewDashboard() {
    setNav("dashboard");
    const available = CONCEPTS.filter((c) => c.available);

    // Combined attempts across concepts (tagged with concept)
    const allAttempts = available.flatMap((c) =>
      Store.conceptState(c.id).attempts.map((a) => ({ ...a, conceptId: c.id, conceptName: c.name }))
    ).sort((a, b) => new Date(a.date) - new Date(b.date));
    const quizzes = allAttempts.filter((a) => a.mode === "quiz");

    const history = [...allAttempts].reverse().slice(0, 15).map((a) => {
      const d = new Date(a.date);
      const when = d.toLocaleDateString(undefined, { month: "short", day: "numeric" }) + " " +
        d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
      const passed = a.mode === "quiz" && a.score >= a.passScore;
      return `<tr>
        <td>${when}</td>
        <td>${a.conceptName}</td>
        <td>L${a.level}</td>
        <td><span class="tag ${a.mode}">${a.mode}</span></td>
        <td>${a.score}/${a.total} ${a.mode === "quiz" ? (passed ? `<span class="tag pass">pass</span>` : `<span class="tag fail">retry</span>`) : ""}</td>
        <td>${Store.fmtSec(a.meanSec)}</td>
        <td>${Store.fmtSec(a.medianSec)}</td>
      </tr>`;
    }).join("");

    const totalQuestions = allAttempts.reduce((s, a) => s + a.total, 0);
    const totalCorrect = allAttempts.reduce((s, a) => s + a.score, 0);
    const accuracy = totalQuestions ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
    const totalPassed = available.reduce((s, c) => s + passedCount(c.id, Store.conceptState(c.id)), 0);
    const totalLevels = available.reduce((s, c) => s + maxLevel(c.id), 0);

    app.innerHTML = `
      <div class="eyebrow">Progress</div>
      <h1 class="page-title">Dashboard</h1>
      <p class="page-sub">Quiz history and timing, broken down by concept and difficulty level.</p>

      <div class="dash-grid">
        <div class="card dash-stat"><div class="v">${totalPassed}/${totalLevels}</div><div class="k">Levels passed</div></div>
        <div class="card dash-stat"><div class="v">${quizzes.length}</div><div class="k">Quizzes taken</div></div>
        <div class="card dash-stat"><div class="v">${totalQuestions}</div><div class="k">Questions answered</div></div>
        <div class="card dash-stat"><div class="v">${accuracy}%</div><div class="k">Overall accuracy</div></div>
      </div>

      ${available.map(conceptDashSection).join("")}

      <h2 class="section-title">Recent sessions</h2>
      <div class="card" style="overflow-x:auto;">
        ${allAttempts.length ? `<table class="dash">
          <thead><tr><th>When</th><th>Concept</th><th>Level</th><th>Mode</th><th>Score</th><th>Mean/q</th><th>Median/q</th></tr></thead>
          <tbody>${history}</tbody>
        </table>` : `<p class="empty-note">No sessions yet — take a practice round or quiz to see stats here.</p>`}
        ${allAttempts.length ? `<p style="margin:14px 0 0;"><button class="danger-link" id="resetBtn">Reset all progress</button></p>` : ""}
      </div>`;

    const rb = document.getElementById("resetBtn");
    if (rb) rb.addEventListener("click", () => {
      if (confirm("Erase all saved progress and stats?")) { Store.resetAll(); viewDashboard(); }
    });
    renderMath();
  }

  /* ---------- Rewards ---------- */

  function viewRewards() {
    setNav("rewards");
    const unlocked = Store.rewardsState().unlocked;
    const balance = pointsBalance();
    const cost = factCost();
    const R = CONFIG.rewards || {};

    const cards = FACTS.map((f, i) => {
      if (unlocked.includes(f.id)) {
        return `<div class="card fact-card">
          <div class="fact-head"><span class="fact-num">${i + 1}</span><h3>${f.title}</h3></div>
          <p>${f.summary}</p>
          <a class="fact-link" href="${f.link}" target="_blank" rel="noopener">${f.linkLabel} ↗</a>
        </div>`;
      }
      return `<div class="card fact-card locked">
        <div class="fact-head"><span class="fact-num">${i + 1}</span><h3>${f.title}</h3></div>
        <p class="fact-teaser">Unlock this fact to read how it works — with a kid-friendly link to learn more.</p>
        <button class="btn primary small" data-unlock="${f.id}" ${balance < cost ? "disabled" : ""}>Unlock · ${cost} pts</button>
      </div>`;
    }).join("");

    app.innerHTML = `
      <div class="eyebrow">Rewards</div>
      <h1 class="page-title">Fact vault</h1>
      <p class="page-sub">Earn points on quizzes — ${R.passPoints ?? 3} points for ${R.minCorrect ?? 6}+ correct, ${R.perfectPoints ?? 5} points for a perfect score. Spend ${cost} points to unlock a “how it works” fact.</p>
      <div class="points-banner card">
        <div><div class="pb-value">${balance}</div><div class="pb-label">points to spend</div></div>
        <div><div class="pb-value">${unlocked.length}/${FACTS.length}</div><div class="pb-label">facts unlocked</div></div>
        <div><div class="pb-value">${Store.totalPointsEarned()}</div><div class="pb-label">earned all-time</div></div>
      </div>
      <div class="fact-list">${cards}</div>`;

    app.querySelectorAll("[data-unlock]").forEach((b) => {
      b.addEventListener("click", () => {
        if (pointsBalance() < cost) return;
        Store.unlockFact(b.dataset.unlock);
        viewRewards();
      });
    });
    renderMath();
  }

  /* ---------- Navigation (event delegation) ---------- */

  document.body.addEventListener("click", (e) => {
    const t = e.target.closest("[data-nav]");
    if (!t) return;
    const { nav, concept, level, mode } = t.dataset;
    if (nav === "home") viewHome();
    else if (nav === "dashboard") viewDashboard();
    else if (nav === "rewards") { e.preventDefault(); viewRewards(); }
    else if (nav === "concept") viewConcept(concept);
    else if (nav === "study") viewStudy(concept, Number(level));
    else if (nav === "session") {
      if (mode === "quiz" && !confirmQuizStart()) return;
      startSession(concept, level, mode);
    }
  });

  function confirmQuizStart() { return true; }

  /* ---------- Boot ---------- */

  async function boot() {
    try {
      const [cfg, ratio, exp, prob, facts] = await Promise.all([
        fetch("data/config.json").then((r) => r.json()),
        fetch("data/questions.json").then((r) => r.json()),
        fetch("data/questions-exponents.json").then((r) => r.json()),
        fetch("data/questions-probability.json").then((r) => r.json()),
        fetch("data/facts.json").then((r) => r.json()).catch(() => ({ facts: [] }))
      ]);
      CONFIG = cfg;
      FIXED = { "ratio-proportion": ratio, "exponents": exp, "probability": prob };
      FACTS = facts.facts || [];
      viewHome();
    } catch (err) {
      app.innerHTML = `<p class="empty-note">Could not load data files (${esc(err.message)}). If you opened this file directly from disk, serve it with a local web server instead (e.g. <code>npx serve</code>).</p>`;
    }
  }

  boot();
})();
