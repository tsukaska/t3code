<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

In the mobile app, open a Markdown file in Files, switch to Preview, and let a workspace image it shows change on disk. Pulling down to refresh reads the text again, but the old image stays for up to 30 minutes.

An image's signed URL is fetched again only when its revision changes. The chat passes a revision; the file screen passed none.

## Change

The file screen passes its refresh count as the image revision, through the context the chat already uses. Images in files opened from a new chat, which has no thread yet, now use that revision too.

Each refresh asks the server for the URL of every workspace image on screen again. When the server reports the same file revision, the image keeps its URL and does not reload.

## Surfaces

- Web / desktop: not affected
- Mobile (`apps/mobile`): done
- Nitro (`apps/mobile-nitro`, the future mobile client): its Markdown preview has no refresh to fix
- Shared logic in `client-runtime`: uses the existing revision handling
- Agents (MCP tool): no new capability

## Scope

Small fix of an obvious bug, so no issue is linked.

Images drawn on their own, through `ThreadMarkdownImage`. Images that the native text view draws inside a line of text, and videos, get their URLs another way and are not changed.

Most of the diff in the file screen is indentation.

## Verification

- A temporary test rendered the real file screen, Markdown preview and image component with their other imports stubbed, switched to Preview and called the pull-to-refresh handler. Before, the image kept the same revision; after, it got a new one. This was checked with a thread and without one. The test is not in this PR because it stubs almost everything around the screen.
- The existing tests for the image component and for the URL revisions pass. `vp run check` passes on the changed files.
- Not checked: the app on a phone or simulator.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
