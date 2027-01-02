<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

In the Nitro app, Copy path gives forward slashes for a file on a Windows machine. To reproduce: connect to a Windows machine, open `apps\web\x.ts` in Files and choose Copy path. It copies `apps/web/x.ts`. Web and `apps/mobile` copy `apps\web\x.ts` for the same file, and so do file links in Nitro's own chat.

Most Windows tools accept both, but not all, and the path does not match what the machine shows. Found by comparing past web fixes with the phone apps.

## Change

Both file menus, for text files and for images and other media, now use the shared `formatFilePathForClipboard`. Paths on macOS and Linux machines are copied as before. Nothing now waits, restarts or changes by default.

## Surfaces

- Web / desktop: not affected, already uses the formatter
- Mobile (`apps/mobile`): not affected, already uses the formatter
- Nitro (`apps/mobile-nitro`, the future mobile client): done
- Shared logic in `client-runtime`: uses the existing helper
- Agents (MCP tool): no new capability

## Scope

Small fix of an obvious bug, so no issue is linked.

## Verification

- A temporary test rendered the real `ThreadFileScreen` with its hooks and native views replaced by stand-ins, then pressed Copy path for a text file and an image. With the folder `C:\repo` it copied `apps/web/x.ts` and `apps/web/x.png` without the change, and `apps\web\x.ts` and `apps\web\x.png` with it. With the folder `/repo` it copied forward slashes in both.
- Tests kept: none, because Nitro has no screen tests.
- Not checked: on a device or simulator, or against a real Windows machine.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
