<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

With T3 Code open in two browser tabs, "Reopen closed tab" forgets what you closed in one of them.

To reproduce:
1. Open T3 Code in two browser tabs.
2. Close a panel tab in the first, then a different one in the second.
3. Reload the first and use Reopen closed tab.

Expected: both closed tabs can be reopened. Actual: only the one closed in the second browser tab is left, because each browser tab saves its own list over the other's.

## Change

The list is now saved through the storage that already merges browser tabs for the terminal drawer, diff panel and right panel. That storage merges records by key, so the list is saved keyed by entry instead of as an array. A list saved by an earlier version is read and converted.

Two things to know:

- If a closed tab cannot be reopened right now, it moves to the back of the line. That move alone is no longer saved, so after a reload it is tried first again.
- Going back to an older version of T3 Code starts with an empty list of closed tabs.

## Surfaces

- Web / desktop: done
- Mobile (`apps/mobile`): has no browser tabs sharing storage
- Nitro (`apps/mobile-nitro`, the future mobile client): has no browser tabs sharing storage
- Shared logic in `client-runtime`: browser storage only
- Agents (MCP tool): no new capability

## Scope

Same fault that was fixed for the terminal drawer, in a store that fix did not touch. No issue was filed.

## Verification

- New test in `closedViewStore.test.ts` loads two copies of the real store on one storage, closes something in each, and reopens something in one.
- Before the change: after a reload the list has 2 entries instead of 3. After: all 3, newest first, and the reopened one stays gone. 3 of 3 tests in the file pass.
- The existing test that reads lists saved by earlier versions still passes. Its type cast changed because the storage is typed by record now. Its data and checks did not.
- Tests for reopening closed tabs, the right panel store and closing previews pass, and so does `vp run check` on both files.
- Not checked: two real browser windows.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
