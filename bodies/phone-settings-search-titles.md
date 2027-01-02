<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

In phone Settings, searching for a setting by the name its page shows can say "No results" although the setting exists. To reproduce: open Settings in either mobile app and search for "Text generators", "Usage sources", "Issue trackers", "Inactive threads", "Pull request routing" or "Thread groups". In `apps/mobile`, "Keep awake" also finds nothing.

Web lists each row's shown title in its search index. Found by comparing past web fixes with the phone apps.

## Change

Each name is now a search term of the page that holds it, in both apps' lists. All strings already exist in the catalog, so there is nothing new to translate. Nothing now waits, restarts or changes by default.

## Surfaces

- Web / desktop: not affected, web already finds these rows
- Mobile (`apps/mobile`): done (seven terms)
- Nitro (`apps/mobile-nitro`, the future mobile client): done (six terms; "Keep awake" was already there)
- Shared logic in `client-runtime`: none needed, each app keeps its own list
- Agents (MCP tool): no new capability

## Scope

Small fix of an obvious gap, so no issue is linked. A page's term is found even when the selected machine is too old to show that section, as with the terms already there.

## Verification

- `settings-search.test.ts` runs the real `apps/mobile` list and matcher. Without the change the seven new searches fail with an empty result. With it, all 21 tests pass.
- Nitro's list lives inside its screen and has no test. A temporary check read the titles and terms from the source file and ran them through Nitro's real matcher: six empty results before, the right page for each after.
- `i18n:check` for the mobile catalogs passes.
- Not checked: the search field on a device or simulator, and no screenshots were taken.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
