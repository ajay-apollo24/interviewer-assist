# Google Meet Interview Helper Add‑on (Apps Script)

This project scaffolds a Google Meet add‑on to help interviewers:

- Capture role (e.g., Developer, PM) and round type (e.g., Problem Solving).
- Suggest questions (predefined + AI-ready stubs for future integration).
- Track asked questions, notes, and simple ratings.
- Suggest what to ask next based on lightweight heuristics.

It uses Google Workspace Add‑ons (Apps Script runtime) to render cards in the Meet side panel.

## Features in this scaffold

- Role and round selection.
- Suggested questions from a small built‑in bank.
- Add custom questions and mark them as asked.
- Capture quick notes and ratings per question.
- Basic next‑question suggestions based on progress and ratings.

## Roadmap hooks

- AI question generation: add calls to Vertex AI / OpenAI in `generateAIQuestions_()`.
- Deeper analysis: integrate transcripts/notes from other systems if/when APIs allow.

## Local Files

- `appsscript.json`: Manifest for the Meet add‑on.
- `Code.gs`: Apps Script source with UI, actions, storage, and heuristics.

## Deploy (Developer/Test)

There are two common ways to develop an Apps Script project:

1) Directly in the Apps Script editor (simplest):

- Create a new Apps Script project from https://script.google.com/.
- Replace the default script with the contents of `Code.gs`.
- Open Project Settings and paste the `appsscript.json` into the manifest editor.
- In the manifest, ensure the `addOns.meet.homepageTrigger` is present.
- Save the project.
- Under Deploy > Test deployments, configure as a Google Workspace Add‑on and install for your account.
- Open Google Meet (same account), start a meeting, and open the add‑on from the side panel.

2) Using `clasp` (optional, not required here):

- Install `clasp` and log in: `npm i -g @google/clasp && clasp login`.
- Create a script and push files. This repo does not include `clasp` config to avoid secrets in source.

## Publishing (Org/Marketplace)

- Convert the test deployment to a deployment and publish via Google Workspace Marketplace.
- You will need a Google Cloud project, OAuth consent, and org/admin approvals.

## Permissions

The manifest uses minimal scopes for an add‑on that renders UI and stores user properties. Expand as needed when integrating external APIs.

## Notes on transcripts/live analysis

Google Meet add‑ons currently do not have general API access to raw audio or live transcripts. This scaffold uses interviewer‑entered notes/ratings to drive recommendations. If Google exposes transcript APIs in the future, or if you integrate with separate note‑taking tools, you can upgrade `suggestNext_()` to use richer signals.

