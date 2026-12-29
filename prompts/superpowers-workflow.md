The Superpowers workflow runs in seven stages. Each stage activates its matching skill before work begins.

Stage one: brainstorming. Draw out intent before building. Ask questions one at a time, short enough to answer. Play the understanding back in chunks small enough to read and digest. Small changes are agreed in chat; larger projects get a written design document.

Stage two: using-git-worktrees. After design approval, create an isolated workspace on a new branch. Run project setup and verify a clean test baseline.

Stage three: writing-plans. Break the approved design into bite-sized tasks of 2-5 minutes each. Every task names exact file paths, complete code, and verification steps.

Stage four: subagent-driven-development or executing-plans. With an approved plan, dispatch a fresh subagent per task with a review after each, or implement every task inline in the current session with one fresh review of the whole branch at the end.

Stage five: test-driven-development. During implementation, enforce RED-GREEN-REFACTOR. Write a failing test, watch it fail, write minimal code, watch it pass, commit. Delete code written before tests.

Stage six: requesting-code-review. Between tasks, review against the plan. Report issues by severity. Critical issues block progress.

Stage seven: finishing-a-development-branch. When tasks complete, verify tests. Present options: merge, PR, keep, or discard. Clean up the worktree.

The agent checks for relevant skills before any task. These are mandatory workflows, not suggestions.
