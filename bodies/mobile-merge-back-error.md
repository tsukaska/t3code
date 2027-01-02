<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

In the released phone app, **Merge back to source** does nothing when the server refuses it. The server refuses while the source thread is running, has queued messages or is archived. The reason only reached the console.

To reproduce: fork a thread, start a turn in the source thread, then open the fork and choose Merge back to source.

Expected: the app says why, as it already does when a thread cannot be resumed.

## Change

The thread screen shows an alert titled "Couldn't merge back" with the server's reason. An interrupted command stays silent. The title is an existing catalog string, already used by the new phone app.

## Surfaces

- Web / desktop: done already, shows a toast.
- Mobile (`apps/mobile`): done here.
- Nitro (`apps/mobile-nitro`, the future mobile client): done already, shows the same alert.
- Shared logic in `client-runtime`: none needed, rendering only.
- Agents (MCP tool): no new capability.

## Scope

A small fix of an obvious bug: a menu item that fails silently. Found by comparing past web fixes with the phone apps. I know of no separate issue.

## Verification

A temporary test mounted the real thread route screen, with its child components and data hooks replaced by stand-ins, and ran Merge back with a command that fails.

- Before: `expected "vi.fn()" to be called with arguments: [ 'Couldn't merge back', … ]` (no alert).
- After: 1 passed. The alert shows the failure text and the app stays on the thread.

Tests kept: none, because the test needed stand-ins for nearly every import of the screen. `vp run check` passes on the changed file.

Not checked: a phone or simulator, and a refusal from a live server.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
