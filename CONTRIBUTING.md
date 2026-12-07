# Contributing

Thanks for helping other people pass the CCA. You don't need to know JavaScript: questions are plain text in a simple format.

## Suggest a question (no code)

[Open a "New question" issue](https://github.com/pedrofragola/cca-exam-simulator/issues/new?template=new-question.yml), fill in the form, and a maintainer adds it for you.

## Add questions to an existing exam

You can do this entirely on github.com:

1. Open the exam file in [`exams/`](exams/), for example `return-of-the-jedi.js`, and click the pencil icon.
2. Copy an existing question block, from `{` to `},`, and paste it after the last question.
3. Change the text, the options and the `answer` letter. Keep the commas between blocks.
4. Click **Commit changes** and choose **Create a new branch and start a pull request**.

The automatic check on the pull request tells you if something is off.

## Add a whole new exam

1. **Fork** this repo and clone your fork.
2. **Copy the template** to a new file named after your exam's id:
   ```sh
   cp exams/TEMPLATE.js exams/hoth-survival.js
   ```
3. **Fill it in**: id, title, description, icon, source, and your questions (format below).
4. **List it** in [`exams/index.js`](exams/index.js):
   ```js
   CCA.loadExams([
     "a-new-hope.js",
     "empire-strikes-back.js",
     "return-of-the-jedi.js",
     "hoth-survival.js",
   ]);
   ```
5. **Check it**: `node scripts/validate.js` (the same check runs on every pull request).
6. **Try it**: open `index.html` in your browser and take your exam.
7. **Open a pull request.**

## Exam format

```js
CCA.addExam({
  "id": "hoth-survival",                  // lowercase, dashes; must match the file name
  "title": "Hoth Survival",
  "description": "Cold, hard questions on Cluster Mesh and BGP.",
  "icon": "❄️",
  "source": {                             // required: credit where the questions come from
    "name": "Your name, or the site or repo",
    "url": "https://github.com/your-user"
  },
  "questions": [
    {
      "section": "Cluster Mesh",          // optional; enables section filter + breakdown
      "question": "Which command shows Cluster Mesh connectivity?",
      "options": [                        // 2 to 6 options, shown as A, B, C, ...
        "`cilium status`",
        "`cilium clustermesh status`",
        "`hubble observe`",
        "`kubectl get ciliumnodes`"
      ],
      "answer": "B",                      // letter of the correct option
      "explanation": "`cilium clustermesh status` reports whether each remote cluster is connected."
    }
  ]
});
```

Questions, options and explanations support `` `inline code` ``, `**bold**`, and fenced code blocks for YAML. In a JSON-style string, write a line break as `\n`:

```js
"question": "What does this policy select?\n```yaml\napiVersion: cilium.io/v2\nkind: CiliumNetworkPolicy\n```"
```

## Naming your exam

Keep the theme going: pick a name in the same spirit that hints at the difficulty or focus. Some unused ideas:

- 🧊 Hoth Survival · 🌋 Mustafar Gauntlet · 🏜️ Tatooine Outpost · 🌲 Endor Patrol
- 🛡️ The Mandalorian Way · 🔴 Sith Lord Trials · 🎯 Trench Run · 🌌 Outer Rim Recon

## Rules for questions

- **Credit your source.** Write your own questions, or use material whose author allows sharing, and link it in `source`.
- **No real exam questions.** Don't share questions from the actual CCA exam. It breaks the exam agreement and hurts everyone.
- **Explain the answer.** A good explanation says why the right answer is right and, if useful, why a tempting option is wrong. A link to the Cilium docs helps.
- **One clearly correct answer** per question.

## Fix a question

Found a wrong answer or a typo? Edit the exam file and open a PR, or open an issue with the exam, the question, and a link to the Cilium docs that backs the fix.
