# Git Collaboration Rules

## Branches

- main: Stable branch
- develop: Development integration
- feature/*: Feature development
- fix/*: Bug fixes

## Branch per Pull Request

- Split work into units of one Pull Request each, based on what was requested.
- Use exactly one branch per Pull Request. Stages or steps of the same work are commits on that branch.
- Do not create new branches in the middle of a task.
- Create a new branch from `develop`, not from another feature or fix branch, so that merging a PR does not bring in another branch's work.
- Do not include work that belongs to a different Pull Request.
- If a new or stacked branch seems necessary, ask before creating it.

## Commit Convention

Use the following format:

type: description

Allowed types:

- feat
- fix
- style
- refactor
- docs
- chore
- test

## Commits

- Keep commits focused.
- Use meaningful commit messages.
- Do not include unrelated changes.

## Pull Requests

- Describe the changes clearly.
- Reference related issues when applicable.
- Include screenshots for UI changes.
- Complete the PR checklist.

## Restrictions

- Do not force push.
- Do not delete branches without approval.
- Do not commit secrets or environment files.
- Do not push directly to main or develop.
- Do not create commits or push changes unless requested.
