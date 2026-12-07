#!/usr/bin/env node
// Checks every exam file listed in exams/index.js. Usage: node scripts/validate.js
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const dir = path.join(__dirname, "..", "exams");
const errors = [];
const warnings = [];

function run(file, onExam, onList) {
  const code = fs.readFileSync(path.join(dir, file), "utf8");
  const CCA = { addExam: onExam, loadExams: onList };
  try {
    vm.runInNewContext(code, { CCA }, { filename: file });
  } catch (e) {
    errors.push(`${file}: ${e.message}`);
  }
}

let files = [];
run("index.js", () => {}, (list) => { files = list; });

const onDisk = fs.readdirSync(dir).filter((f) => f.endsWith(".js") && !["index.js", "TEMPLATE.js"].includes(f));
onDisk.filter((f) => !files.includes(f)).forEach((f) => errors.push(`${f} is not listed in exams/index.js`));

const ids = new Set();
let total = 0;

for (const file of files) {
  if (!fs.existsSync(path.join(dir, file))) { errors.push(`exams/index.js lists ${file}, which does not exist`); continue; }
  const exams = [];
  run(file, (e) => exams.push(e));
  if (exams.length !== 1) { errors.push(`${file}: must call CCA.addExam exactly once (found ${exams.length})`); continue; }
  const e = exams[0];
  const err = (msg) => errors.push(`${file}: ${msg}`);

  if (!/^[a-z0-9-]+$/.test(e.id || "")) err(`"id" must be lowercase letters, numbers and dashes`);
  else if (`${e.id}.js` !== file) err(`file name must be "${e.id}.js"`);
  if (ids.has(e.id)) err(`duplicate id "${e.id}"`);
  ids.add(e.id);
  if (!e.title) err(`"title" is required`);
  if (!e.description) err(`"description" is required`);
  if (/\.(svg|png|webp|jpe?g)$/i.test(e.icon || "") && !fs.existsSync(path.join(dir, "..", e.icon))) err(`icon file "${e.icon}" does not exist`);
  if (!e.source || !e.source.name || !/^https?:\/\//.test(e.source.url || "")) err(`"source" needs a "name" and an http(s) "url"`);
  if (!Array.isArray(e.questions) || !e.questions.length) { err(`"questions" must be a non-empty list`); continue; }

  const seen = new Set();
  e.questions.forEach((q, i) => {
    const at = `question ${i + 1}`;
    if (typeof q.question !== "string" || !q.question.trim()) err(`${at}: "question" is required`);
    else if (seen.has(q.question.trim())) warnings.push(`${file}: ${at} is a duplicate`);
    else seen.add(q.question.trim());
    if (!Array.isArray(q.options) || q.options.length < 2 || q.options.length > 6) err(`${at}: "options" must have 2 to 6 entries`);
    else if (q.options.some((o) => typeof o !== "string" || !o.trim())) err(`${at}: every option must be non-empty text`);
    else if (!"ABCDEF".slice(0, q.options.length).includes(q.answer || "-")) err(`${at}: "answer" must be a letter from A to ${"ABCDEF"[q.options.length - 1]}`);
    if (!q.explanation) warnings.push(`${file}: ${at} has no explanation`);
  });
  total += e.questions.length;
  console.log(`✓ ${file}: ${e.title}, ${e.questions.length} questions`);
}

warnings.forEach((w) => console.warn(`warning: ${w}`));
if (errors.length) {
  errors.forEach((e) => console.error(`✗ ${e}`));
  process.exit(1);
}
console.log(`\nAll good: ${files.length} exams, ${total} questions.`);
