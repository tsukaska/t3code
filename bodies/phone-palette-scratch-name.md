<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

In a language other than English, the phone command palette says "No project" in English. To reproduce: set the app to German, open a chat that has no project, and open the command palette. The project row, the "New thread in …" action and the second line of each such chat show the English name. Searching for the translated name does not find the project row.

The server always names this project in English and the clients translate it. The thread headers and the web palette do. Found by comparing past web fixes with the phone apps.

## Change

Both palettes now use the shared `scratchProjectDefaultLabel` for these three places. A scratch project the user renamed keeps its name.

In another language, typing the English "No project" no longer finds the row by its title, as on web.

## Surfaces

- Web / desktop: not affected, the web palette already translates it
- Mobile (`apps/mobile`): done
- Nitro (`apps/mobile-nitro`, the future mobile client): done
- Shared logic in `client-runtime`: uses the existing helper
- Agents (MCP tool): no new capability

## Scope

Small fix of an obvious translation bug, so no issue is linked. The string is already translated.

## Verification

- Temporary tests rendered each real palette with one scratch project and one chat in it, a German resolver, and the surrounding hooks and views replaced by stand-ins. Without the change the three places read "No project"; with it they read "Kein Projekt". Same result in both apps.
- Tests kept: none, a kept version would need most of the app replaced by stand-ins. The existing palette tests in both apps pass.
- Not checked: the palette on a device or simulator, typing a search, and no screenshots were taken.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
