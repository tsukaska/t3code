<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

Pressing Escape to cancel a drag also does what Escape does on the page behind it:

- In thread details, drag a block by its grip while the agent is running and press Escape. The drag is cancelled, and the running turn is stopped.
- In Settings, drag a microphone or an environment route and press Escape. The drag is cancelled, and the Settings window closes.

Expected: Escape only cancels the drag.

## Change

These three lists used the drag library's stock pointer sensor, which cancels on Escape but lets the key through. They now use the sensor the sidebar and the right panel tabs already use, which claims Escape while a drag is active.

That sensor also cancels a drag when the window loses focus. Nothing else about these lists changes: same 4px start distance, same grips, same keyboard dragging.

## Surfaces

- Web / desktop: done for thread details, microphones and environment routes
- Mobile (`apps/mobile`): uses native gestures, not this sensor
- Nitro (`apps/mobile-nitro`, the future mobile client): uses native gestures, not this sensor
- Shared logic in `client-runtime`: rendering only
- Agents (MCP tool): no new capability

## Scope

One cause in three lists. The same bug was fixed earlier for the sidebar and right panel tabs. No issue was filed.

## Verification

New Chromium tests with the real components and synthetic pointer events:

- Thread details with the real chat shortcuts. Before: `expected [ 'main' ] to deeply equal []` (stop ran once). After: stop does not run, and a second Escape still stops the turn.
- Microphone list inside the real Settings modal. Before: the modal and the list are gone after Escape, so the cancel message is never found. After: the modal stays open.
- Environment routes. Before: the page received the key once. After: not at all.

All tests in the three touched files pass, as do the sidebar sensor, thread details card and panel, and voice settings tests. One existing route test sent pointer moves without a pressed button, which this sensor treats as a release, so its events now say the button is down as real ones do. `vp run check` on the touched files passes.

Not checked: a mouse drag by hand in a running app, and no recording was made.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
