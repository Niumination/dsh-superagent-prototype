/** Loads packaged built-in skill definitions and prompt templates from disk. */
import { readFileSync } from 'node:fs'
import { packagePath } from '../infra/paths.ts'
/**
 * Reads a packaged text file with normalized Unix line endings.
 * @throws Naming the file when it is missing or whitespace-only, because `dsh-superagent` cannot load without it.
 */
function packaged(...parts: string[]): { path: string; text: string } {
  const path = packagePath(...parts)
  let text: string
  try { text = readFileSync(path, 'utf8').replaceAll('\r\n', '\n') }
  catch (error) {
    throw (error as NodeJS.ErrnoException).code === 'ENOENT' ? new Error(`Missing packaged file: ${path}`, { cause: error }) : error
  }
  if (!text.trim()) throw new Error(`Empty packaged file: ${path}`)
  return { path, text }
}
function load(name: string) {
  const { path, text } = packaged('skills', `dsh-superagent-${name}`, 'SKILL.md')
  const match = /^---\nname: ([^\n]+)\ndescription: ([^\n]+)\n---\n\n([\s\S]*)$/.exec(text)
  if (!match) throw new Error(`Invalid packaged skill: ${path}`)
  return { name: match[1]!, description: match[2]!, content: match[3]!, path }
}
export const bundledSkills = {
  feishu: load('feishu'),
  github: load('github'),
  'brainstorming': load('brainstorming'),
  'writing-plans': load('writing-plans'),
  'executing-plans': load('executing-plans'),
  'test-driven-development': load('test-driven-development'),
  'systematic-debugging': load('systematic-debugging'),
  'verification-before-completion': load('verification-before-completion'),
  'diagnosing-superpowers': load('diagnosing-superpowers'),
  'dispatching-parallel-agents': load('dispatching-parallel-agents'),
  'requesting-code-review': load('requesting-code-review'),
  'receiving-code-review': load('receiving-code-review'),
  'using-git-worktrees': load('using-git-worktrees'),
  'finishing-a-development-branch': load('finishing-a-development-branch'),
  'subagent-driven-development': load('subagent-driven-development'),
  'writing-skills': load('writing-skills'),
  'using-superpowers': load('using-superpowers'),
}
/**
 * Loads a built-in prompt file (`prompts/<name>.md`). Source `.md` files are written one sentence per line for
 * readable diffs; `promptFile` joins lines within each paragraph with spaces while keeping blank-line paragraph breaks.
 */
export function promptFile(name: string): string {
  const paragraphs = packaged('prompts', `${name}.md`).text.trim().split(/\n(?:[ \t]*\n)+/)
  return paragraphs.map(paragraph => paragraph.split('\n').map(line => line.trim()).join(' ')).join('\n')
}
