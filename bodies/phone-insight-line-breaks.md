<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

Claude's Explanatory style writes an Insight block with one point per line:

```
`★ Insight ─────────────────────`
First point
Second point
`─────────────────────────────────`
```

On the phone apps the heading, the points and the closing rule run together into one paragraph with long dashes in the middle. Web keeps each line since #22239. Found by comparing past web fixes with the phone apps.

## Change

A reply that holds an Insight block now keeps its line breaks, decided by the shared check web already uses. As on web, this applies to the whole reply, so a hard wrapped paragraph elsewhere in it also breaks where it was written. Other replies are unchanged. This does not add web's callout box.

## Surfaces

- Web / desktop: already correct, not changed
- Mobile (`apps/mobile`): done, for replies, sent messages, thinking and linked threads
- Nitro (`apps/mobile-nitro`, the future mobile client): done, same places
- Shared logic in `client-runtime`: none needed, the check is already in `packages/shared`
- Agents (MCP tool): no new capability

## Scope

Small fix for an obvious display bug that web already fixed, so no separate issue.

## Verification

- Tests kept: none, since neither app's message screen can be loaded in the test setup.
- One-off check for mobile: compiled the real `ThreadFeed.tsx` with its other imports stubbed, rendered its reply component with the block above, and passed the result to the real native parser (its WASM build). Before: 0 line breaks. After: 3. A plain wrapped reply gives 0 both times.
- One-off check for nitro: the same for `Markdown.tsx`. The native view was told to drop line breaks before and keeps them after. User bubbles and plain text are unchanged.
- `vp run check` on the changed files passes.
- Not checked: a device or simulator, so there are no screenshots. The nitro call sites and the linked thread screens are type checked only.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
