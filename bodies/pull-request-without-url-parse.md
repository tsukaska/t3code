<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

In a browser without `URL.parse` (Safari before 18, Chrome and Firefox before 126), opening any GitHub pull request replaces the page with the error screen. Other pages work there.

To reproduce: remove `URL.parse` in the console (`delete URL.parse`) before opening a GitHub pull request, or use one of those browsers. Expected: the pull request opens.

`changeRequestMediaHost` runs while the pull request panel renders and calls `URL.parse` directly. Client code ships without a polyfill for it.

## Change

Use the shared `parseUrl` helper, which exists for this reason.

## Surfaces

- Web / desktop: done through the shared function
- Mobile (`apps/mobile`): uses the same shared function; not known to have the bug
- Nitro (`apps/mobile-nitro`, the future mobile client): uses the same shared function; not known to have the bug
- Shared logic in `client-runtime`: done
- Agents (MCP tool): rendering only

## Scope

One-line fix of a crash, same cause as the earlier Workflows page fix. No issue was filed.

## Verification

- New test in `packages/client-runtime/src/pullRequestMarkdown.test.ts` removes `URL.parse` and reads the media host of a github.com and an Enterprise pull request.
- Before the change: fails with `TypeError: URL.parse is not a function`. After: 37 of 37 tests in the file pass.
- `vp run check` on both files passes.
- Not checked: a real old browser. No screenshots, since nothing looks different in current browsers.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
