# Parent Boundary Coach Agent Map

## Read Order

1. `CONTEXT.md` for task routing when present.
2. Read the project's current plans, task trackers, and source documentation.
3. Inspect relevant implementation and current evidence for the task.
4. Treat generated reports as secondary evidence, never as proof of current state.

## Project Boundaries

- `reference/`

## Working Rules

- Work only inside this project unless a task explicitly names a shared dependency.
- Preserve the existing architecture; ICM capabilities do not require identical folder names.
- Treat `TASKS-DRAFT.md` as proposed scope, not measured completion.
- Run the narrowest available verification before changing status evidence.
- Stop at credential, deployment, payment, legal, or scope-approval gates that require Ty.

## ICM

Use the installed `icm-system` skills. New projects route to `icm-start`; audits of existing work route to `icm-audit`.
