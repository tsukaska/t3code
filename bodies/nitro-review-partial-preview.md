<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

In the Nitro app, Review can say "No uncommitted changes" with a check mark while it is still reading the new files. To reproduce: in a repository whose only uncommitted changes are new, untracked files, open Review on a thread for the first time and pick the uncommitted changes. The check mark shows first and the files appear after it, later in large folders. With other changes present, the new files are missing at first and nothing shows that more is coming.

The server answers twice on a first read: tracked changes first, marked `incomplete`, then the full result. Web keeps its loading text while that first answer is empty, and `apps/mobile` skips it. Found by comparing past web fixes with the phone apps.

## Change

While the answer for the selected section is `incomplete` and the full one is on its way, the Nitro screen counts as loading. An empty first answer shows "Loading changes". A first answer with changes is still shown at once, now with the refresh spinner. A clean folder shows "No uncommitted changes" only after the full answer; refreshes of a clean folder do not flicker.

## Surfaces

- Web / desktop: not affected, web already checks `incomplete`
- Mobile (`apps/mobile`): not affected, it already checks `incomplete`
- Nitro (`apps/mobile-nitro`, the future mobile client): done
- Shared logic in `client-runtime`: none needed, rendering only
- Agents (MCP tool): no new capability

## Scope

Small fix of an obvious bug, so no issue is linked.

## Verification

- A temporary test rendered the real `ThreadReviewScreen` with the data hooks and native views replaced by stand-ins. For an empty first answer it showed "No uncommitted changes" without the change and "Loading changes" with it. For a first answer with changes, the spinner was off before and on after. A clean folder, its refresh, and a finished diff were the same before and after.
- Tests kept: none. Nitro has no screen tests, and the check needs about 25 stand-ins.
- Not checked: the screen on a device or simulator, against a real server, and no screenshots were taken.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
