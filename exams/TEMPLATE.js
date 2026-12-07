// Copy this file to exams/<your-exam-id>.js, fill it in, and add the file name to exams/index.js.
// Run `node scripts/validate.js` to check it. See CONTRIBUTING.md for details.
CCA.addExam({
  // Lowercase letters, numbers and dashes. Must match the file name.
  "id": "your-exam-id",
  // A name in the same spirit as the others, e.g. "Rogue One" or "The Kessel Run".
  "title": "Your Exam Name",
  "description": "One sentence about what this exam focuses on.",
  // An emoji, or a small square image in icons/, e.g. "icons/your-exam-id.svg".
  "icon": "🛸",
  // Where the questions come from. Required, so the original authors get credit.
  "source": {
    "name": "Who or what the questions come from",
    "url": "https://example.com/where-the-questions-come-from"
  },
  "questions": [
    {
      // Optional. Used for the section filter and the per-section score.
      "section": "Architecture",
      // Supports `inline code`, **bold** and ```yaml fenced blocks```.
      "question": "Which component enforces network policy on each node?",
      // 2 to 6 options. They are shown as A, B, C, ...
      "options": [
        "Cilium Operator",
        "Hubble Relay",
        "Cilium Agent",
        "cilium CLI"
      ],
      // The letter of the correct option.
      "answer": "C",
      // Shown after answering. Explain why, not just what.
      "explanation": "The Cilium Agent runs on every node as a DaemonSet and programs the eBPF datapath that enforces policy."
    }
  ]
});
