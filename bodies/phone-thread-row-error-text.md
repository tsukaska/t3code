<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

When a provider refuses a turn and its message is a JSON body, the failed thread's row on both phone apps starts with `{"type":"error","status":400…`. The row is one line, so the readable reason is cut off.

To reproduce: a Codex turn refused because the account cannot use the chosen model. The repository's Codex tests and stories carry this message shape.

Expected: the sentence inside the body, as web's error banner shows (#21483).

## Change

The function web's banner already used moves to `client-runtime` and gets a plain name. Both phone rows use it. The web captain panel printed the same raw text for a failed thread, so it uses it too. Text that is not such a JSON body shows as before.

## Surfaces

- Web / desktop: done, the banner is unchanged and the captain panel now shows the sentence.
- Mobile (`apps/mobile`): done here.
- Nitro (`apps/mobile-nitro`, the future mobile client): done here.
- Shared logic in `client-runtime`: the function lives here now.
- Agents (MCP tool): rendering only.

## Scope

A small fix of unreadable text. Found by comparing past web fixes with the phone apps. I know of no separate issue.

## Verification

Temporary tests gave a failed thread with a JSON body to the real row code on each phone, with stand-in components.

- `apps/mobile`, before: `expected 'FailedFork{"type":"error","status":40…' not to contain '"status":400'`. After: 1 passed.
- `apps/mobile-nitro`, before: `expected '{"type":"error","status":400,…' to be 'The 'gpt-x' model is not supported.'`. After: 1 passed.

Tests kept: the existing test of the function, now importing it from `client-runtime` (2 passed). `vp run check` passes on the changed files.

Not checked: a phone or simulator, a live Codex refusal, and the captain panel in a browser. No screenshots yet.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
