# BranchWise Lab

A self-guided React + Vite website for running real, small Git/GitHub branching experiments. The site explains procedures and provides starter files. **It never runs Git commands for you**: every command shown is copied for the learner to execute in their own terminal.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production build, run `npm run build`; preview it with `npm run preview`.

## Included

- Responsive field guide with prerequisites, Git setup, GitHub repository setup, and two-developer workflow.
- Real `login.js` overlapping-edit conflict walkthrough with resolution steps.
- Separate one, three, seven, and fourteen day protocol pages and downloadable ZIP starter packs under `public/experiments/`.
- Daily versus end-only integration guide; the guide distinguishes branch lifetime, synchronization, and integration frequency.
- Results table with CSV export, editable labor cost assumptions, terminal command copy buttons, troubleshooting, and a local progress checklist.

## Experiment design notes

Agree on a fixed task, edits, people, environment, and definition of “resolution time” before starting. Record branch age, synchronization events, integration attempts, conflicts, resolution time, test time, and completed tasks. Run multiple trials per condition where practical and report both raw results and normalized rates. A single classroom run is a demonstration, not evidence that one strategy is universally faster.

The 14-day page supports a **virtual timeline** for short demonstrations: advance through 14 labeled workdays using one fixed task/check-in per virtual day. This models work periods only; it does not reproduce two calendar weeks of fatigue, learning, or shifting requirements. For those effects, run the protocol over real elapsed days. Branch lifetime is the age of a branch before integration; synchronization means bringing main into a branch; integration frequency means merging completed work into main. These variables should be logged separately.

## GitHub collaboration

Create an empty GitHub repository and add the second developer as a collaborator. Each developer should clone into a distinct working copy. Never share one working directory between two people. Use a disposable practice repository; avoid force-pushes on shared branches.

## Starter packs

`public/experiments/day-{1,3,7,14}-starter.zip` contains a README protocol card, `login.js`, and a CSV results template for that duration. Editable source files are in matching `public/experiments/day-{n}/` folders.
