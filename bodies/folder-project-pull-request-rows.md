<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

In a project that is a folder of several repositories, a thread with two or more linked pull requests shows checks and the Merge or Ready button only for the first one. The others show neither.

To reproduce:
1. Add a folder that holds several repositories as a project. Have no other project on the same host (for example, no other GitHub project).
2. Link two pull requests to one thread.
3. Open thread details and expand the pull request list.

Expected: every row shows checks and its action, as the first row does.

## Change

These extra rows look for a project on the pull request's host. A folder of several repositories has no remote, so nothing is found and the row stops reading live detail. The row now falls back to the thread's own project when that project has no remote, as pull request links and hover cards already do.

These rows now read their detail from the host while the list is open, as rows in ordinary projects already do. That means more host requests for people with folder projects.

## Surfaces

- Web / desktop: done
- Mobile (`apps/mobile`): not affected; its linked pull request list reads checks from the saved thread and has no Merge button
- Nitro (`apps/mobile-nitro`, the future mobile client): same as mobile
- Shared logic in `client-runtime`: no change
- Agents (MCP tool): rendering only

## Scope

Small fix of an obvious bug in one row component. No issue was filed.

## Verification

- New test in `ThreadDetailsPrRow.browser.test.tsx` renders the real rows in Chromium for a folder project with two linked pull requests. Host answers are mocked.
- Before the change: `expected [ Array(1) ] to have a length of 2 but got 1` (one Merge button for two pull requests). After: 6 of 6 tests in the file pass.
- The file's query mock now returns nothing for a row without a query, as the real hook does. Without that it hid this bug.
- `vp run check` on both files passes.
- Not checked: a running app with a real folder project, and no screenshots were taken.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
