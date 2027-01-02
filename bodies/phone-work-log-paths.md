<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

In the phone apps, when Claude reads or edits a file, the row in the thread shows the full path from the root of the computer, such as `Read /Users/me/code/shop/apps/web/src/Cart.tsx`. The row is one line, so on a phone it is usually cut off before the file name. Web shortens these paths to the project. Found by comparing past web fixes with the phone apps.

## Change

Both phone apps now write a file inside the thread's workspace from the workspace root: `Read apps/web/src/Cart.tsx`. This covers the single row, the live row while the agent works, and the live header of a group of tool calls. Files outside the workspace keep their full path, and command rows are unchanged.

Web also puts the workspace folder's name in front (`shop/apps/web/...`). The phones leave it out to save width. Threads opened in a sheet from a link do not know their workspace folder, so they still show full paths.

## Surfaces

- Web / desktop: already correct, not changed
- Mobile (`apps/mobile`): done
- Nitro (`apps/mobile-nitro`, the future mobile client): done
- Shared logic in `client-runtime`: the row labels and the thread feed take the workspace root
- Agents (MCP tool): no new capability

## Scope

Small display fix, so no separate issue.

## Verification

- A new test in `packages/client-runtime/src/work-log/threadFeed.test.ts` builds the feed from a `Read` call, a file edit, a file outside the workspace and a command, and checks the labels with and without a workspace root. It fails without the change, because the full path is shown, and passes with it.
- The other work log tests in `client-runtime` pass (335 in total), as does `vp run check` on the changed files.
- Not checked: a device or simulator, so there are no screenshots. The lines in each app that pass the workspace root along are only type checked.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
