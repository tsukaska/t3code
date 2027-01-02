<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

GitHub, GitLab and other hosts read `\[text\]` and `\(text\)` as plain brackets. Bots and Jira links often write them. T3 Code draws them as a formula in some places, so "[Endpoint MFE]" loses its brackets and spaces and jumps out of its line:

- Web: issue pages, with Render math on. Pull requests were fixed earlier.
- `apps/mobile`: pull requests and issues, with Render math on.
- `apps/mobile-nitro`: pull requests and issues, always, since it has no such setting.

To reproduce: open an issue or pull request whose body contains `Fix \[Endpoint MFE\] text, \(foo bar\)`. Expected: `Fix [Endpoint MFE] text, (foo bar)`, as on the host's site.

## Change

- Web: issue text no longer reads `\[ \]` and `\( \)` as formulas, same as pull request text.
- Phones: before the text reaches the renderer, those brackets are written as character references (`&#91;`), which every Markdown parser shows as a bracket. This finds them with the shared math parser, so code stays untouched.

Formulas written with `$` or in a `math` code block still render everywhere. Chat messages do not change.

What changes for existing text: an issue that used `\(x^2\)` as a formula now shows `(x^2)`, as its host does. An existing web test wrote its issue formula that way to check that issues still typeset math. It now uses `$x^2$`, and it still checks that. If issues were meant to keep `\( \)`, the web line can be dropped on its own.

## Surfaces

- Web / desktop: done for issues; pull requests were already correct
- Mobile (`apps/mobile`): done
- Nitro (`apps/mobile-nitro`, the future mobile client): done
- Shared logic in `client-runtime`: the shared function is in `packages/shared/src/markdownMath.ts`, next to the math parser
- Agents (MCP tool): rendering only

JavaScript only, so the `apps/mobile` native fingerprint does not change.

## Scope

The earlier fix covered web pull requests only. Found by comparing past web fixes with the phone apps. No issue was filed.

## Verification

Each check failed before the change and passes after:

- Web (`wordsHast.test.ts`, issue case): the HTML contained a formula `<svg`. After: 89 of 89 pass.
- Mobile (`pullRequestAutolinks.test.ts`): the app's own Markdown parser, run as WebAssembly, returned `LatexMathDisplay` and `LatexMathInline` for the brackets. After: only the `$` formula is math, and task list taps still map to the right place. 5 of 5 pass.
- Nitro: run once with the real `prewarmMarkdown` and mocked native views, not added to the PR. Android got formulas `Endpoint MFE`, `foo bar`, `x^2` before and only `x^2` after. The iOS text, read by the same WebAssembly parser, gave three formulas before and one after.
- Shared function: a new test in `markdownMath.test.ts` covers nesting, code and `$`.
- `vp run check` on the touched files passes.

Not checked: any phone or simulator, and Nitro's own native drawing code. No screenshots were taken.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
