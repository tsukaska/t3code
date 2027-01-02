<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

On both phone apps, an OpenCode model's Agent option lists "Plan". Plan mode is no longer offered to users, and web hides this agent (#51475). A thread set to it from a phone does not edit files, and web's composer then does not show which agent it is on.

To reproduce: pick an OpenCode model on a phone and open its Agent option.

Expected: the other agents, without Plan, as on web.

## Change

Web's filter moves to `client-runtime` and both phone apps use it. If the current selection already holds the Plan agent, the phones still list it, so the picker shows the agent the thread really uses. Web's settings pages follow the same rule. Once another agent is picked, Plan is gone from the list.

## Surfaces

- Mobile (`apps/mobile`): done here.
- Nitro (`apps/mobile-nitro`, the future mobile client): done here.
- Web / desktop: same behaviour; two functions moved and their imports changed.
- Shared logic in `client-runtime`: the two functions live here now.
- Agents (MCP tool): not changed.

## Scope

A small fix that brings the phones in line with web. A phone user who picks the Plan agent on purpose can no longer do so. Found by comparing past web fixes with the phone apps. I know of no separate issue.

## Verification

One test added to an existing test file in each phone app, calling the function that fills the picker.

- `apps/mobile`, before: `expected [ 'build', 'plan' ] to deeply equal [ 'build' ]`, 1 failed and 5 passed. After: 6 passed.
- `apps/mobile-nitro`, before: the same message, 1 failed and 3 passed. After: 4 passed.

Existing tests: 33 passed in three web files (provider models, model selection, composer provider state), 6 passed in `client-runtime` model traits. `vp run check` passes on the changed files.

Not checked: a phone or simulator, a live OpenCode server, and the web settings pages in a browser. No screenshots yet.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
