<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

In the new phone app, playing an audio clip in a chat and then playing a second one leaves both sounding at once, until one is paused by hand. The native players do not stop each other.

Expected: starting a clip pauses the one already playing, as on web (#65069) and in the released phone app.

## Change

A small `playAudio` function remembers the last started player and pauses it before another starts. Clips in chat messages and the audio file viewer both use it.

Opening the viewer does not pause a clip by itself. Pressing play there does.

## Surfaces

- Web / desktop: done already.
- Mobile (`apps/mobile`): done already, one audio session is handed over.
- Nitro (`apps/mobile-nitro`, the future mobile client): done here.
- Shared logic in `client-runtime`: none needed, this is platform playback.
- Agents (MCP tool): no new capability.

## Scope

A small fix of an obvious bug. Found by comparing past web fixes with the phone apps. I know of no separate issue.

## Verification

A temporary test rendered two real message clips with a stand-in native player and pressed play on each.

- Before: the first player got `load, play` and no pause.
- After: the first player got `load, play, pause`, the second `load, play`.

Tests kept: none. `vp run check` passes on the changed files.

Not checked: real sound on a phone or simulator. The file viewer's button was not run in the test. It calls the same function.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
