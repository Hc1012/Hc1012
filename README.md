## Joseph Chames

**[Explore my portfolio](https://hc1012.github.io/Hc1012/)** · [Selected work](https://hc1012.github.io/Hc1012/#work) · [Research notes](https://hc1012.github.io/Hc1012/#research)

I studied chemical engineering and worked in production planning at Johnson Matthey before completing an MSc in Applied AI. One question drives much of my work. **When does a model make a better decision than a simple rule?**

### [SafePlant Agent](https://github.com/Hc1012/SafePlant-Agent) · Reactor simulation

I simulated faults in a chemical reactor and compared five ways to respond to the first alarm. With the same safety checks, a fixed cooling policy passed **69 of 101** scenarios. The language model passed **65**. In two cases, the system replaced a passing suggestion with a failing one.

**[Launch reactor replay](https://hc1012.github.io/SafePlant-Agent/)** · [Explore the fallback audit](https://github.com/Hc1012/SafePlant-Agent/blob/master/docs/REPLAY.md) · [Inspect two decisions on GitHub](https://github.com/Hc1012/SafePlant-Agent/blob/master/docs/OUTCOMES.md) · [Download the interactive explorer](https://github.com/Hc1012/SafePlant-Agent/raw/refs/heads/master/docs/outcome-explorer.html)

### More of my work

| Project | What you can explore |
| --- | --- |
| [OperatorMark](https://github.com/Hc1012/OperatorMark) | I trained ten neural operators to model fluid flow. Seven modified copies met the study’s performance criteria and evaded both ownership checks, but only with a numerical solver running on every prediction. |
| [Planning Navigator](https://github.com/Hc1012/Planning-Navigator) | Check a planning claim against the exact Southwark policy it cites. [Try 18 examples](https://hc1012.github.io/Planning-Navigator/) and compare your judgement with the model’s. |
| [RepoVeritas](https://github.com/Hc1012/RepoVeritas) | I labelled 294 claims about Python code. Run the scorer to see how a baseline gets 64% of the test set right while missing every case with insufficient evidence. |

Both demos run in your browser without an account or API key.

### How I test a model's judgement

- **Does the evidence support the answer?** I started with [verifier calibration](https://github.com/Hc1012/ntkmirror-isr-calibration), measured [sensitivity to evidence order](https://github.com/Hc1012/order-dispersion-scaling) and tested [similar but irrelevant code](https://github.com/Hc1012/isr-code-grounding). [ClinVeritas](https://github.com/Hc1012/ClinVeritas) explores the same question for consultation notes. Its labels still need independent review.
- **When should an agent stop?** [Epistemic Gate](https://github.com/Hc1012/epistemic-gate/blob/main/docs/RESULTS.md#which-actions-were-lost) reduced critical errors but blocked more legitimate actions. I measured which tasks lost ground.
- **What changes during training?** [Rare Word Pulse](https://github.com/Hc1012/Rare-Word-Pulse) compares a word in two contexts after one exposure. A separate [scaling study](https://hc1012.github.io/ntk-scaling-experiments/) tracks loss and approximation error across six budgets.
