<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

On both phone apps, with projects grouped by repository (the default), a new chat in a project that is a sub-folder of a repository shows the repository's name. The heading asks "What should we build in acme/shop?" although the chat will run in the `billing-api` folder.

To reproduce: add a repository and one of its sub-folders as two projects, then start a new chat in the sub-folder project from a route that can pick it, such as the command palette. The phone project picker itself only offers the group's main checkout, so this is uncommon.

Expected: the sub-folder's own name, as the thread rows and web's new-chat heading show.

## Change

Both screens looked up the group's title by hand. They now call `homeProjectDisplayNamesByKey`, the function that names the thread rows. It returns the group's name, except for a sub-folder, which keeps its own title.

## Surfaces

- Mobile (`apps/mobile`): done here, heading and project button.
- Nitro (`apps/mobile-nitro`, the future mobile client): done here, same two places.
- Web / desktop: already correct (#25064).
- Shared logic in `client-runtime`: existing function, unchanged.
- Agents (MCP tool): rendering only.

## Scope

A small fix of a wrong name. Every other project keeps the name it had. Found by comparing past web fixes with the phone apps. I know of no separate issue.

## Verification

Temporary tests gave the real `apps/mobile` screen (stand-in components) and the real nitro hook a repository project and its sub-folder project.

- `apps/mobile`, before: `"acme/shop", "Project: acme/shop"` where `"billing-api", "Project: billing-api"` was expected. After: 1 passed.
- `apps/mobile-nitro`, before: `[ 'acme/shop', 'acme/shop' ]`, expected `[ 'acme/shop', 'billing-api' ]`. After: 1 passed.

Existing tests: 9 passed in `apps/mobile` (new-task flow and draft route), 10 passed in nitro (new chat). `vp run check` passes on the changed files. No test is kept: the naming rule is an existing shared function.

Not checked: a phone or simulator. No screenshots yet.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
