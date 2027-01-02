<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

A browser can close a page's IndexedDB connection without telling the page. After that, T3 Code on the web no longer saves voice recordings on the device, and recordings saved earlier read as missing. Nothing says so. If you then record a message, leave it unsent and reload, the recording is gone.

Expected: recordings keep being saved.

To reproduce in the test: save a recording, close the store's database connection, then save and read another one. I have not caught a browser doing this on its own here. The project icon cache already handles the same fault.

## Change

When the connection turns out to be closed, the store opens the database again and retries once, as the project icon cache does. Nothing changes while the connection is healthy.

## Surfaces

- Web / desktop: done
- Mobile (`apps/mobile`): does not use IndexedDB
- Nitro (`apps/mobile-nitro`, the future mobile client): does not use IndexedDB
- Shared logic in `client-runtime`: browser storage only
- Agents (MCP tool): no new capability

## Scope

Small fix in one function, same cause as the earlier project icon fix. No issue was filed.

## Verification

- New test in `useComposerStash.browser.test.tsx`, where the store's other recording tests live. It uses real IndexedDB in Chromium and really closes the connection, which gives the same `InvalidStateError` and no close event.
- Before the change: `expected null not to be null` when reading the saved recording. After: 10 of 10 tests in the file pass.
- `vp run check` on both files passes.
- Not checked: a connection closed by the browser itself, and Safari or Firefox.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
