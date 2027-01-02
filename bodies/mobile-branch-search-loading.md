<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

In the released phone app, searching for a branch that is not in the first loaded page says "No matching branches" until the server answers. Then the branch appears.

To reproduce: in a repository with more branches than one page, start a new task, open the branch picker and search for an older branch.

Expected: "Loading branches…" until the search is answered, as on web (#45806).

## Change

While a search runs, the branch hook keeps showing the last list on purpose. The two pickers treated that kept list as an answer. The hook now also says whether the current search has had its first page, and both pickers use that.

The pickers cannot simply test for "pending": a live branch list stays pending after it has answered, so a search with no match would load forever.

## Surfaces

- Web / desktop: done already.
- Mobile (`apps/mobile`): done here, new task and scheduled task branch pickers.
- Nitro (`apps/mobile-nitro`, the future mobile client): done already, it does not keep the old list and uses the same first-page check.
- Shared logic in `client-runtime`: none needed, the value already comes from the shared page summary.
- Agents (MCP tool): rendering only.

## Scope

A small fix of a wrong message. Found by comparing past web fixes with the phone apps. I know of no separate issue.

## Verification

A temporary test rendered both real pickers with the real branch hook and stand-in components, searched, and then answered.

- Before, while waiting: both showed "No matching branches" (2 failed).
- After: "Loading branches…", then the found branch. A search answered with no rows, still marked pending, shows "No matching branches" (2 passed).

Tests kept: none. Existing branch query, git sheet and scheduled task tests pass. `vp run check` passes on the changed files.

Not checked: a phone or simulator. No screenshots yet.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
