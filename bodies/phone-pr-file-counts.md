<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

On the phone apps, turn on "Hide whitespace changes" and open the files of a pull request that re-indents code. The added and removed line counts shrink, per file and in total, and a file with only whitespace changes shows +0 −0. The numbers no longer match the pull request. Web keeps the real counts since #16162. Found by comparing past web fixes with the phone apps.

## Change

Line counts now come from the patch as the host sent it. Only the rows leave out whitespace changes. A file with only whitespace changes now shows its real counts above an empty diff, as on web. Nothing changes with the setting off, which is the default. Reviews inside a thread are not affected.

## Surfaces

- Web / desktop: already correct, not changed
- Mobile (`apps/mobile`): done
- Nitro (`apps/mobile-nitro`, the future mobile client): done
- Shared logic in `client-runtime`: none, each app has its own review model
- Agents (MCP tool): no new capability

## Scope

Small fix for an obvious counting bug that web already fixed, so no separate issue.

## Verification

- The same new test in `apps/mobile/src/features/pull-requests/pullRequestDiffPages.test.ts` and `apps/mobile-nitro/src/features/pull-requests/pullRequests.test.ts` reads a two-file patch with the setting on. Without the change both fail on the totals (expected +3 −3). With it they pass: +2 −2 and +1 −1 per file.
- Other tests in those files and `reviewModel.test.ts` pass, as does `vp run check` on the changed files.
- Not checked: a device or simulator, so there are no screenshots.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
