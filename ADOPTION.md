# Adopting Superpowers into the DSH Ecosystem

This document describes how the [Superpowers](https://github.com/obra/superpowers) methodology has been adopted into the DeepSeek Harness (DSH) `dsh-superagent` ecosystem.

## What was adopted

### Skills (in `skills/`)

Each Superpowers skill was adapted into a DSH-compatible skill under `skills/dsh-superagent-<name>/SKILL.md`, following the same frontmatter format (`name`, `description`) and content pattern as the existing `dsh-superagent-github` and `dsh-superagent-feishu` skills.

| Superpowers skill | DSH skill name | Description |
|---|---|---|
| brainstorming | dsh-superagent-brainstorming | Draw out intent before building |
| writing-plans | dsh-superagent-writing-plans | Break approved design into tasks |
| executing-plans | dsh-superagent-executing-plans | Implement inline with one review |
| test-driven-development | dsh-superagent-test-driven-development | Enforce RED-GREEN-REFACTOR |
| systematic-debugging | dsh-superagent-systematic-debugging | 4-phase root cause process |
| verification-before-completion | dsh-superagent-verification-before-completion | Verify before success |
| diagnosing-superpowers | dsh-superagent-diagnosing-superpowers | Diagnose session issues |
| dispatching-parallel-agents | dsh-superagent-dispatching-parallel-agents | Concurrent subagent workflows |
| requesting-code-review | dsh-superagent-requesting-code-review | Pre-review checklist |
| receiving-code-review | dsh-superagent-receiving-code-review | Respond to review feedback |
| using-git-worktrees | dsh-superagent-using-git-worktrees | Isolated workspace on new branch |
| finishing-a-development-branch | dsh-superagent-finishing-a-development-branch | Merge/PR decision workflow |
| subagent-driven-development | dsh-superagent-subagent-driven-development | Subagent per task with review |
| writing-skills | dsh-superagent-writing-skills | Create new skills |
| using-superpowers | dsh-superagent-using-superpowers | Bootstrap/introduction |

### Prompts (in `prompts/`)

Three prompt files were added to provide the Superpowers methodology as injectable prompt parts:

- `superpowers-bootstrap.md` — bootstrap instructions loaded at session start
- `superpowers-workflow.md` — the 7-stage workflow description
- `superpowers-philosophy.md` — the four core philosophical principles

### Skill registration

All 15 new skills were registered in `src/app/skill-files.ts` under the `bundledSkills` export, alongside the existing `feishu` and `github` skills. The `load()` function reads them from `skills/dsh-superagent-<name>/SKILL.md`.

## How to use

The skills are loaded automatically by the DSH superagent at runtime. Workers and orchestrators can reference them by name (e.g., `dsh-superagent-brainstorming`) when the task matches their description. The Superpowers methodology is embedded as mandatory workflows — the agent checks for relevant skills before any task.

## Mapping notes

- Superpowers' `using-superpowers` bootstrap skill maps to DSH's session-start prompt injection pattern.
- Superpowers' `subagent-driven-development` aligns with DSH's `spawn_teammate` / subagent delegation model.
- Superpowers' `writing-skills` aligns with DSH's skill system (`skill-files.ts`, `bundledSkills`).
- Superpowers' TDD philosophy complements DSH's existing test infrastructure.
