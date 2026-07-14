# Parent Boundary Coach Agent Map

## Read Order

1. `PROJECT-STATUS.json` for measured state and next action.
2. `CONTEXT.md` for task routing.
3. The active checklist named by `PROJECT-STATUS.json`.
4. Relevant implementation and audit evidence only.

## Project Boundaries

- `reference/`

## Working Rules

- Work only inside this project unless a task explicitly names a shared dependency.
- Preserve the existing architecture; ICM capabilities do not require identical folder names.
- Treat `TASKS-DRAFT.md` as proposed scope, not measured completion.
- Run the narrowest available verification before changing status evidence.
- Stop at credential, deployment, payment, legal, or scope-approval gates that require Ty.

## ICM

This project uses Ty's local ICM implementation at `C:/Users/Tyrone/Projects/icm-starter-repo-package`. Use `ICM AUDIT` to recalculate evidence.
