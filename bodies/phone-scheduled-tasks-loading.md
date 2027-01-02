<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

On both phone apps, Settings > Scheduled tasks says "Connect an environment to view and create scheduled tasks." while the saved environment is still connecting. The message goes away once the environment's settings arrive.

To reproduce: open Scheduled tasks right after launching the app, before the environment has connected.

Expected: "Loading…", as web shows (#60416) and as the other phone settings pages show.

## Change

The task list on both phones, and the released app's task editor, now check whether an environment in scope is still connecting. If so they show "Loading…". The check and the text already exist.

## Surfaces

- Web / desktop: done already.
- Mobile (`apps/mobile`): done here, list and editor.
- Nitro (`apps/mobile-nitro`, the future mobile client): done here, list. Its editor never shows this message.
- Shared logic in `client-runtime`: none needed, the pending check is already shared.
- Agents (MCP tool): rendering only.

## Scope

A small fix of a wrong message. Found by comparing past web fixes with the phone apps. I know of no separate issue.

## Verification

- `apps/mobile`: added a case to `SettingsScheduledTasksRouteScreen.test.tsx` that renders the real list. Before: `expected 'Connect an environment to view and cr…' to be 'Loading…'` (1 failed, 8 passed). After: 9 passed.
- `apps/mobile-nitro`: a temporary test rendered the real list with stand-in components. It failed with the same message before and passed after. Not kept.
- `vp run check` passes on the changed files.

Not checked: a phone or simulator. The editor's message was changed the same way but not rendered in a test. No screenshots yet.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
