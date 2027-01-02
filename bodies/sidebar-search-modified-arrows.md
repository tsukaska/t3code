<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

In the sidebar's thread search, Shift+Up and Shift+Down move the highlighted result instead of selecting text. On a Mac, Cmd+Up and Cmd+Down do the same instead of moving the caret.

To reproduce: type in the sidebar search until results show, then press Shift+Up. Expected: the query is selected, as in any text field. Actual: nothing is selected and the highlight moves.

## Change

Up and Down with Shift, Ctrl, Cmd or Alt are left to the text field. Alt+Down still opens the recent searches list. Every other search box in the app already works this way. This one has its own key handler.

Plain Up and Down do not change.

## Surfaces

- Web / desktop: done
- Mobile (`apps/mobile`): native search field, no such handler
- Nitro (`apps/mobile-nitro`, the future mobile client): native search field, no such handler
- Shared logic in `client-runtime`: keyboard handling in the sidebar only
- Agents (MCP tool): no new capability

## Scope

Small fix of an obvious bug. The same rule was applied earlier to every combobox and to pull request comments. No issue was filed.

## Verification

- New test in `Sidebar.search.browser.test.tsx` opens the whole app in Chromium with a fake environment, types a search and presses Shift+Up.
- Before the change: the selection stays at `[7, 7]` instead of `[0, 7]`. After: the query is selected, the highlight stays, and plain Down still moves it. 6 of 6 tests in the file pass.
- `vp run check` on both files passes.
- Not checked: Cmd+Up and Cmd+Down on a Mac. They go through the same condition.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
