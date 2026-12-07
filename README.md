# 🐝 CCA Exam Simulator

Free, open-source practice exams for the **Cilium Certified Associate (CCA)** certification, in your browser.

**▶ Try it: https://pedrofragola.github.io/cca-exam-simulator/**

No sign-up, no install, no tracking. Pick a trial, answer, learn from the explanations.

## How to use

1. Open **https://pedrofragola.github.io/cca-exam-simulator/**.
2. Pick an exam, then choose:
   - **Training**: you see the right answer and why, after every question. Best for learning.
   - **Exam**: timed like the real CCA, score at the end. Best for checking if you're ready.
3. At the end, review your mistakes and hit **Retry the ones I missed**.

Aim for 75% or more before you book the real exam.

## The exams

| Exam | Questions | What it's like | Source |
|---|---|---|---|
| <img src="icons/a-new-hope.svg" width="20"> **A New Hope** | 52 | Where every journey starts. Every CCA domain, section by section. | [cncf-exams/certified-cillium-associate-cca](https://gitlab.com/cncf-exams/certified-cillium-associate-cca) |
| <img src="icons/empire-strikes-back.svg" width="20"> **The Empire Strikes Back** | 50 | The tough middle chapter: YAML-heavy questions on policy, service mesh and Gateway API. | [cncf-exams/certified-cillium-associate-cca](https://gitlab.com/cncf-exams/certified-cillium-associate-cca) |
| <img src="icons/return-of-the-jedi.svg" width="20"> **Return of the Jedi** | 60 | The final test: original questions, weighted by domain like the real exam: concepts, YAML and CLI scenarios. | Written for this project from the [Isovalent CCA Study Guide](https://github.com/isovalent/CCA-Study-Guide) topics |
| <img src="icons/order-66.svg" width="20"> **Order 66** | all | Every question from every exam, shuffled. No mercy. | all of the above |

## Features

- **Training mode**: see the correct answer and explanation right after each question.
- **Exam mode**: timed like the real exam (1.5 minutes per question), flag questions, change answers, get your score at the end.
- Pick 10, 20, 30, 60 or all questions, filter by section, shuffle the order.
- Results with a per-section breakdown, a review of your mistakes, and "retry the ones I missed".
- Your best score per exam is saved in your browser.
- Keyboard: `A`–`E` to answer, `←` `→` to move, `F` to flag.

## Run it locally

It's three static files and a folder of exams. No build step.

```sh
git clone https://github.com/pedrofragola/cca-exam-simulator.git
cd cca-exam-simulator
open index.html          # or: python3 -m http.server 8000, then http://localhost:8000
```

## Contribute questions

Every question helps someone pass. Pick the way that suits you:

| You want to… | Do this |
|---|---|
| Suggest a question, no code | [Open a "New question" issue](https://github.com/pedrofragola/cca-exam-simulator/issues/new?template=new-question.yml) and fill in the form |
| Add questions to an exam | Edit the exam's file in [`exams/`](exams/) on GitHub (pencil icon) and copy an existing question block |
| Add a whole new exam | Copy [`exams/TEMPLATE.js`](exams/TEMPLATE.js) and list it in [`exams/index.js`](exams/index.js) |
| Report a wrong answer | [Open a "Fix a question" issue](https://github.com/pedrofragola/cca-exam-simulator/issues/new?template=fix-question.yml) with a link to the Cilium docs |

Step-by-step guide: [CONTRIBUTING.md](CONTRIBUTING.md). Every pull request is checked automatically.

## About the CCA

The CCA is an online, proctored, multiple-choice exam from the Linux Foundation and CNCF. It covers Cilium architecture, network policy, service mesh, observability, installation and configuration, Cluster Mesh, eBPF, and BGP and external networking. Study from the source:

- [CNCF CCA curriculum](https://github.com/cncf/curriculum)
- [CCA exam page](https://training.linuxfoundation.org/certification/cilium-certified-associate-cca/)
- [Cilium documentation](https://docs.cilium.io)
- [Isovalent CCA Study Guide](https://github.com/isovalent/CCA-Study-Guide), topics and resources per exam domain
- [Isovalent labs](https://isovalent.com/resource-library/labs/), free hands-on Cilium labs

## Credits

- **A New Hope** and **The Empire Strikes Back**: questions from the community study repo [gitlab.com/cncf-exams/certified-cillium-associate-cca](https://gitlab.com/cncf-exams/certified-cillium-associate-cca). Thank you to its author.
- **Return of the Jedi**: original questions written for this project. The domains, weights and topics follow the [Isovalent CCA Study Guide](https://github.com/isovalent/CCA-Study-Guide) (CC BY-NC 4.0), and each explanation links to the Cilium documentation it is based on.

If you are the author of any question here and want something changed or removed, please open an issue.

## Disclaimer

This is a community study aid. It is not affiliated with or endorsed by the Linux Foundation, CNCF or Isovalent, and it does not contain real exam questions.

## License

The simulator code is [MIT](LICENSE). The Return of the Jedi questions are MIT too. The A New Hope and The Empire Strikes Back questions belong to their original author (see Credits).
