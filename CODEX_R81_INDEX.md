# Current working entry: HAIXU R8.1

Root: this repository. Frozen previous version: R8.0 / fa5aaf6a.

Read only `R8.1_README.md`, the requested `数据/R81/<tower>f<floor>-plan.json`, and relevant functions in `源文件/build-r81.mjs` / `r81-kit.mjs`.

- A2 3–20: HQ / staff programme; 4F internal restaurant. 21/25: hotel services. 26–29: hotel component reuse. 30: reservation only.
- A1 13–15: domestic hardware / robotics. LINK13: same-company corridor.
- Core, columns, lifts, stairs, façade retained. Parent lookup MUST traverse active scene; global `nodes.findIndex(name)` is unsafe because of retained historical duplicates.
- Local: build/validate floor assets; integration: `r81-integrate.mjs`; viewer-only: `build-viewer-r81.mjs`; drawings: `draw-r81.py`; professional gaps: `r81-engineering.mjs`.
- New source and assets go through lint/test. Do not regenerate geometry for UI changes; never claim concept checks are engineering/star certification.
- Preserve existing edits, history and proxy/auth config. Only sync GitHub main after checks; existing Vercel CI deploys web resources. No implicit Drive mutation.
