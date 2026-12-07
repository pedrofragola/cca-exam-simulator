/* CCA Exam Simulator: plain JavaScript, no build step, no dependencies. */
"use strict";

const PASS_MARK = 75;          // percent
const MINUTES_PER_QUESTION = 1.5; // the real CCA: 60 questions in 90 minutes
const LETTERS = "ABCDEF";

// Every question from every exam, shuffled. Built from the loaded exams.
const ALL_EXAMS = {
  id: "order-66",
  title: "Order 66",
  description: "Every question from every exam, shuffled. No mercy.",
  icon: "icons/order-66.svg",
  virtual: true,
};

const CCA = {
  exams: [],
  files: [],
  addExam(exam) {
    const file = document.currentScript && document.currentScript.dataset.file;
    this.exams.push(Object.assign({ file }, exam));
  },
  loadExams(files) {
    this.files = files;
    Promise.all(files.map(loadScript)).then(start);
  },
};

function loadScript(file) {
  return new Promise((resolve) => {
    const s = document.createElement("script");
    s.src = "exams/" + file;
    s.dataset.file = file;
    s.onload = resolve;
    s.onerror = () => { console.error("Could not load exams/" + file); resolve(); };
    document.body.appendChild(s);
  });
}

/* ---------- helpers ---------- */

const $ = (sel, root = document) => root.querySelector(sel);
const app = () => $("#app");

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// Minimal markdown: ```fenced blocks```, `inline code`, **bold**, line breaks.
function md(text) {
  return String(text ?? "").split(/```[\w-]*\n?([\s\S]*?)```/g).map((part, i) => {
    if (i % 2) return `<pre><code>${esc(part.replace(/\n$/, ""))}</code></pre>`;
    return esc(part.trim())
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|\s)(https?:\/\/[^\s<]*[^\s<.,;:)])/g,
        '$1<a href="$2" target="_blank" rel="noopener">$2</a>')
      .replace(/\n/g, "<br>");
  }).filter(Boolean).join("");
}

// An exam icon is an emoji or the path of a small image, such as icons/a-new-hope.svg.
function icon(exam, cls) {
  const value = exam.icon || "🛰️";
  return /\.(svg|png|webp|jpe?g)$/i.test(value)
    ? `<img class="${cls}" src="${esc(value)}" alt="">`
    : `<span class="${cls}">${esc(value)}</span>`;
}

function shuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function fmtTime(ms) {
  const s = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function sections(questions) {
  return [...new Set(questions.map((q) => q.section || "General"))];
}

function questionsOf(exam) {
  if (!exam.virtual) return exam.questions.map((q) => ({ ...q, from: exam.title }));
  return CCA.exams.flatMap(questionsOf);
}

const best = {
  get: (id) => Number(localStorage.getItem("cca-best-" + id)) || null,
  set(id, pct) { if (pct > (this.get(id) || 0)) localStorage.setItem("cca-best-" + id, pct); },
};

/* ---------- home ---------- */

function start() {
  const order = CCA.files;
  CCA.exams.sort((a, b) => order.indexOf(a.file) - order.indexOf(b.file));
  renderHome();
}

function renderHome() {
  stopTimer();
  const total = CCA.exams.reduce((n, e) => n + e.questions.length, 0);
  const cards = [...CCA.exams, ALL_EXAMS].map((exam) => {
    const qs = questionsOf(exam);
    const secs = sections(qs).length;
    const score = best.get(exam.id);
    const src = exam.virtual
      ? `<span class="muted">${CCA.exams.length} exams combined</span>`
      : `<a href="${esc(exam.source.url)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">Source: ${esc(exam.source.name)}</a>`;
    return `
      <button class="card exam-card${exam.virtual ? " all-exams" : ""}" data-id="${esc(exam.id)}">
        ${icon(exam, "icon")}
        <span class="title">${esc(exam.title)}</span>
        <span class="desc">${esc(exam.description)}</span>
        <span class="meta">${qs.length} questions${secs > 1 ? ` · ${secs} sections` : ""}${
          score ? ` · <span class="best">Best ${score}%</span>` : ""}</span>
        <span class="src">${src}</span>
      </button>`;
  }).join("");

  app().innerHTML = `
    <header class="hero">
      <p class="eyebrow">Cilium Certified Associate</p>
      <h1>CCA Exam Simulator</h1>
      <p class="tagline">Free practice exams for the CCA. Pick your trial, young Padawan. May the Force (and eBPF) be with you.</p>
      <p class="stats"><b>${CCA.exams.length}</b> exams · <b>${total}</b> questions · pass mark <b>${PASS_MARK}%</b></p>
    </header>
    <main class="wrap">
      <section class="grid">${cards}</section>
      <section class="about card">
        <h2>How it works</h2>
        <ul>
          <li><b>Training mode</b> shows the right answer and explanation as soon as you answer.</li>
          <li><b>Exam mode</b> is timed (${MINUTES_PER_QUESTION} min per question, like the real exam) and shows your score at the end.</li>
          <li>Keyboard: <kbd>A</kbd>–<kbd>E</kbd> to answer, <kbd>←</kbd> <kbd>→</kbd> to move, <kbd>F</kbd> to flag.</li>
          <li>Want to add an exam? <a href="https://github.com/pedrofragola/cca-exam-simulator/blob/main/CONTRIBUTING.md" target="_blank" rel="noopener">It's one file.</a></li>
        </ul>
      </section>
    </main>
    ${footer()}`;

  app().querySelectorAll(".exam-card").forEach((el) =>
    el.addEventListener("click", () => renderSetup(el.dataset.id)));
}

function footer() {
  const seen = new Map();
  CCA.exams.forEach((e) => seen.set(e.source.url, e.source.name));
  const credits = [...seen].map(([url, name]) =>
    `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(name)}</a>`).join(" · ");
  return `
    <footer class="wrap footer">
      <p>Questions come from: ${credits}. Thank you to their authors.</p>
      <p>Study the source: <a href="https://github.com/cncf/curriculum" target="_blank" rel="noopener">CNCF CCA curriculum</a> ·
        <a href="https://docs.cilium.io" target="_blank" rel="noopener">Cilium docs</a> ·
        <a href="https://training.linuxfoundation.org/certification/cilium-certified-associate-cca/" target="_blank" rel="noopener">CCA exam page</a></p>
      <p class="muted">Community project. Not affiliated with the Linux Foundation, CNCF or Isovalent.
        <a href="https://github.com/pedrofragola/cca-exam-simulator" target="_blank" rel="noopener">GitHub</a></p>
    </footer>`;
}

/* ---------- setup ---------- */

function findExam(id) {
  return id === ALL_EXAMS.id ? ALL_EXAMS : CCA.exams.find((e) => e.id === id);
}

function renderSetup(id) {
  const exam = findExam(id);
  const qs = questionsOf(exam);
  const counts = [10, 20, 30, 60].filter((n) => n < qs.length);
  const secs = sections(qs);

  app().innerHTML = `
    <main class="wrap narrow">
      <button class="link back">← All exams</button>
      <div class="card setup">
        <div class="setup-head">
          ${icon(exam, "icon big")}
          <div><h2>${esc(exam.title)}</h2><p class="muted">${esc(exam.description)}</p></div>
        </div>

        <fieldset>
          <legend>Mode</legend>
          <label class="choice"><input type="radio" name="mode" value="training" checked>
            <span><b>Training</b><small>See the answer and explanation after each question.</small></span></label>
          <label class="choice"><input type="radio" name="mode" value="exam">
            <span><b>Exam</b><small>Timed. Change answers, flag questions, see your score at the end.</small></span></label>
        </fieldset>

        <fieldset>
          <legend>Questions</legend>
          <select id="count">
            ${counts.map((n) => `<option value="${n}">${n} random questions</option>`).join("")}
            <option value="all" selected>All ${qs.length} questions</option>
          </select>
          ${secs.length > 1 ? `
          <select id="section">
            <option value="">All sections</option>
            ${secs.map((s) => `<option>${esc(s)}</option>`).join("")}
          </select>` : ""}
          <label class="check"><input type="checkbox" id="shuffle" ${exam.virtual ? "checked" : ""}> Shuffle question order</label>
        </fieldset>

        <button class="primary" id="go">Engage hyperdrive 🚀</button>
      </div>
    </main>`;

  $(".back").onclick = renderHome;
  $("#go").onclick = () => {
    const mode = $('input[name="mode"]:checked').value;
    const count = $("#count").value;
    const section = $("#section") ? $("#section").value : "";
    let pool = section ? qs.filter((q) => (q.section || "General") === section) : qs;
    if (count !== "all") pool = shuffle(pool).slice(0, Number(count));
    else if ($("#shuffle").checked) pool = shuffle(pool);
    // A random subset is always shuffled; keep it in order only when "all" and unchecked.
    beginQuiz(exam, pool, mode, { full: count === "all" && !section });
  };
}

/* ---------- quiz ---------- */

let quiz = null;
let timerId = null;

function stopTimer() { clearInterval(timerId); timerId = null; }

function beginQuiz(exam, questions, mode, { full }) {
  quiz = {
    exam, questions, mode, full,
    idx: 0,
    answers: new Array(questions.length).fill(null),
    flags: new Set(),
    started: Date.now(),
    deadline: mode === "exam" ? Date.now() + questions.length * MINUTES_PER_QUESTION * 60000 : null,
  };
  stopTimer();
  if (quiz.deadline) timerId = setInterval(tick, 1000);
  renderQuestion();
}

function tick() {
  const left = quiz.deadline - Date.now();
  const el = $("#timer");
  if (el) {
    el.textContent = "⏱ " + fmtTime(left);
    el.classList.toggle("low", left < 5 * 60000);
  }
  if (left <= 0) finish();
}

function correctCount() {
  return quiz.answers.filter((a, i) => a === quiz.questions[i].answer).length;
}

function renderQuestion() {
  const { questions, idx, answers, mode, exam } = quiz;
  const q = questions[idx];
  const picked = answers[idx];
  const reveal = mode === "training" && picked !== null;
  const answered = answers.filter((a) => a !== null).length;

  const status = mode === "training"
    ? `<span class="pill">Score ${correctCount()}/${answered}</span>`
    : `<span class="pill" id="timer">⏱ ${fmtTime(quiz.deadline - Date.now())}</span>`;

  const options = q.options.map((text, i) => {
    const L = LETTERS[i];
    let cls = "opt";
    if (reveal && L === q.answer) cls += " correct";
    else if (reveal && L === picked) cls += " wrong";
    else if (!reveal && L === picked) cls += " selected";
    return `<button class="${cls}" data-letter="${L}" ${reveal ? "disabled" : ""}>
      <span class="letter">${L}</span><span class="text">${md(text)}</span></button>`;
  }).join("");

  let feedback = "";
  if (reveal) {
    const ok = picked === q.answer;
    feedback = `
      <div class="feedback ${ok ? "good" : "bad"}">
        <b>${ok ? "✓ Correct. The Force is with you." : `✗ Not quite. The answer is ${q.answer}.`}</b>
        ${q.explanation ? `<div class="explanation">${md(q.explanation)}</div>` : ""}
      </div>`;
  }

  const palette = questions.map((qq, i) => {
    let cls = "dot";
    if (i === idx) cls += " current";
    if (answers[i] !== null) {
      cls += mode === "training" ? (answers[i] === qq.answer ? " good" : " bad") : " done";
    }
    if (quiz.flags.has(i)) cls += " flag";
    return `<button class="${cls}" data-i="${i}" aria-label="Question ${i + 1}">${i + 1}</button>`;
  }).join("");

  const last = idx === questions.length - 1;
  app().innerHTML = `
    <div class="topbar">
      <div class="wrap topbar-inner">
        <button class="link" id="quit">✕ Quit</button>
        <span class="topbar-title">${icon(exam, "icon small")} ${esc(exam.title)}</span>
        ${status}
      </div>
      <div class="progress"><span style="width:${(100 * answered) / questions.length}%"></span></div>
    </div>
    <main class="wrap narrow">
      <div class="card question">
        <p class="qmeta">Question ${idx + 1} of ${questions.length}${
          q.section ? ` · ${esc(q.section)}` : ""}${exam.virtual ? ` · ${esc(q.from)}` : ""}${
          quiz.flags.has(idx) ? " · 🚩 flagged" : ""}</p>
        <div class="stem">${md(q.question)}</div>
        <div class="options">${options}</div>
        ${feedback}
      </div>
      <nav class="controls">
        <button id="prev" ${idx === 0 ? "disabled" : ""}>← Previous</button>
        ${mode === "exam" ? `<button id="flag">${quiz.flags.has(idx) ? "Unflag" : "🚩 Flag"}</button>` : ""}
        ${last
          ? `<button class="primary" id="finish">Finish</button>`
          : `<button class="primary" id="next">Next →</button>`}
      </nav>
      <div class="palette">${palette}</div>
      ${mode === "exam" && !last ? `<p class="center"><button class="link" id="finish">Finish exam now</button></p>` : ""}
    </main>`;

  app().querySelectorAll(".opt:not([disabled])").forEach((b) =>
    b.addEventListener("click", () => choose(b.dataset.letter)));
  app().querySelectorAll(".dot").forEach((b) =>
    b.addEventListener("click", () => go(Number(b.dataset.i))));
  $("#quit").onclick = () => { if (confirm("Quit this run? Your progress will be lost.")) renderHome(); };
  $("#prev").onclick = () => go(idx - 1);
  if ($("#next")) $("#next").onclick = () => go(idx + 1);
  if ($("#flag")) $("#flag").onclick = toggleFlag;
  app().querySelectorAll("#finish").forEach((b) => (b.onclick = confirmFinish));
  window.scrollTo({ top: 0 });
}

function choose(letter) {
  if (quiz.mode === "training" && quiz.answers[quiz.idx] !== null) return;
  quiz.answers[quiz.idx] = letter;
  renderQuestion();
}

function go(i) {
  if (i < 0 || i >= quiz.questions.length) return;
  quiz.idx = i;
  renderQuestion();
}

function toggleFlag() {
  quiz.flags.has(quiz.idx) ? quiz.flags.delete(quiz.idx) : quiz.flags.add(quiz.idx);
  renderQuestion();
}

function confirmFinish() {
  const open = quiz.answers.filter((a) => a === null).length;
  if (open && !confirm(`${open} question${open > 1 ? "s are" : " is"} still unanswered. Finish anyway?`)) return;
  finish();
}

/* ---------- results ---------- */

function finish() {
  stopTimer();
  const { questions, answers, exam } = quiz;
  const right = correctCount();
  const pct = Math.round((100 * right) / questions.length);
  const passed = pct >= PASS_MARK;
  if (quiz.full) best.set(exam.id, pct);
  quiz.result = { right, pct, passed, took: Date.now() - quiz.started };

  const bySection = {};
  questions.forEach((q, i) => {
    const s = (bySection[q.section || "General"] ||= { right: 0, total: 0 });
    s.total++;
    if (answers[i] === q.answer) s.right++;
  });
  const rows = Object.entries(bySection).map(([name, s]) => {
    const p = Math.round((100 * s.right) / s.total);
    return `<div class="row"><span>${esc(name)}</span>
      <span class="bar"><span class="${p >= PASS_MARK ? "good" : "bad"}" style="width:${p}%"></span></span>
      <span class="num">${s.right}/${s.total}</span></div>`;
  }).join("");

  const wrong = questions.filter((q, i) => answers[i] !== q.answer);

  app().innerHTML = `
    <main class="wrap narrow">
      <div class="card results ${passed ? "pass" : "fail"}">
        <p class="eyebrow">${icon(exam, "icon small")} ${esc(exam.title)}</p>
        <div class="score-big">${pct}%</div>
        <h2>${passed ? "The Force is strong with you." : "Do or do not. Train some more."}</h2>
        <p class="muted">${right} of ${questions.length} correct · ${passed ? "Pass" : "Below"} the ${PASS_MARK}% mark · ${fmtTime(quiz.result.took)} taken</p>
        ${Object.keys(bySection).length > 1 ? `<div class="sections">${rows}</div>` : ""}
        <div class="actions">
          ${wrong.length ? `<button class="primary" id="retry">Retry the ${wrong.length} I missed</button>` : ""}
          <button id="again">Same exam again</button>
          <button id="home">All exams</button>
        </div>
      </div>
      <h3 class="review-title">Review <label class="check"><input type="checkbox" id="only-wrong" ${wrong.length ? "checked" : ""}> Only show mistakes</label></h3>
      <div id="review"></div>
    </main>
    ${footer()}`;

  const drawReview = () => {
    const onlyWrong = $("#only-wrong").checked;
    $("#review").innerHTML = questions.map((q, i) => {
      const a = answers[i];
      if (onlyWrong && a === q.answer) return "";
      const opts = q.options.map((t, j) => {
        const L = LETTERS[j];
        const cls = L === q.answer ? "correct" : L === a ? "wrong" : "";
        return `<div class="opt static ${cls}"><span class="letter">${L}</span><span class="text">${md(t)}</span></div>`;
      }).join("");
      return `<div class="card question">
        <p class="qmeta">Question ${i + 1}${q.section ? ` · ${esc(q.section)}` : ""} · ${
          a === null ? "not answered" : a === q.answer ? "✓ correct" : `✗ you chose ${a}`}</p>
        <div class="stem">${md(q.question)}</div>
        <div class="options">${opts}</div>
        ${q.explanation ? `<div class="explanation">${md(q.explanation)}</div>` : ""}
      </div>`;
    }).join("") || `<p class="center muted">No mistakes. Impressive.</p>`;
  };
  drawReview();
  $("#only-wrong").onchange = drawReview;
  $("#home").onclick = renderHome;
  $("#again").onclick = () => renderSetup(exam.id);
  if ($("#retry")) $("#retry").onclick = () => beginQuiz(exam, shuffle(wrong), quiz.mode, { full: false });
  window.scrollTo({ top: 0 });
}

/* ---------- keyboard ---------- */

document.addEventListener("keydown", (e) => {
  if (!quiz || quiz.result || !$(".question .options") || e.metaKey || e.ctrlKey || e.altKey) return;
  if (!$("#quit")) return; // not on a question screen
  const k = e.key.toUpperCase();
  const n = LETTERS.indexOf(k) >= 0 ? LETTERS.indexOf(k) : "123456".indexOf(e.key);
  if (n >= 0 && n < quiz.questions[quiz.idx].options.length) choose(LETTERS[n]);
  else if (e.key === "ArrowRight" || e.key === "Enter") go(quiz.idx + 1);
  else if (e.key === "ArrowLeft") go(quiz.idx - 1);
  else if (k === "F" && quiz.mode === "exam") toggleFlag();
});
