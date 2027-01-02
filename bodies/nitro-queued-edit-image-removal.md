<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

In the new phone app, if you edit a queued message and only remove one of its images, and the message starts before you save, it goes out with the image and the edit closes without a word. A text change does show a notice.

To reproduce: queue a message with text and an image, edit it, remove the image, and wait for the message to start.

Expected: the app says the message already started, as the released app does and as it does for a text change.

## Change

Removing one of the message's attachments is now recorded on the edit and counts as a change. The existing recovery then runs: the text returns to the composer when that is empty, otherwise the edit is dropped. Both cases show the existing notice.

The message itself still goes out with the image. It has already started, so the removal cannot reach it.

## Surfaces

- Web / desktop: done already, a similar loss was fixed in #40763.
- Mobile (`apps/mobile`): done already.
- Nitro (`apps/mobile-nitro`, the future mobile client): done here.
- Shared logic in `client-runtime`: none needed, the exit rule is already shared and only its input was incomplete.
- Agents (MCP tool): no new capability.

## Scope

A small fix of an edit lost silently. Found by comparing past web fixes with the phone apps. I know of no separate issue.

## Verification

Added a case to `composerDrafts.test.ts` that removes an image from a real queued edit and starts the run.

- Before: `expected '' to be 'original'` (1 failed, 16 passed).
- After: 17 passed.

`composerAttachments.test.ts` also passes. `vp run check` passes on the changed files.

Not checked: a phone or simulator. The test checks the returned text, not the notice on screen. The same branch sets both.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
