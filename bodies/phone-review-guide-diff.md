<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

On the phone apps, a rewritten review guide can show its new text beside code from before the push. To reproduce, with review guides turned on:

1. Open a pull request on a phone and leave it open.
2. Push new commits to it.
3. Rewrite the guide and open one of its stops.

The stop reuses the diff that the pull request screen underneath already loaded, with no sign that it is old. Web reads a guide's diff per head since #37864. Found by comparing past web fixes with the phone apps.

## Change

A guide stop now asks for the diff under the head its guide was written for, for every page of the diff.

The first stop opened for a given head now reads the diff from the server instead of reusing the one on screen, so it can show a short loading state, and the server may ask the host for that diff again. Later stops of the same guide share the result. This matches web.

## Surfaces

- Web / desktop: already correct, not changed
- Mobile (`apps/mobile`): done
- Nitro (`apps/mobile-nitro`, the future mobile client): done
- Shared logic in `client-runtime`: none needed, the diff query already takes the head
- Agents (MCP tool): no new capability

## Scope

Small fix for an obvious stale data bug that web already fixed, so no separate issue.

## Verification

- New test in `apps/mobile/src/features/pull-requests/usePullRequestDiff.test.tsx` loads two pages, then opens a reader for a newer head. Without the change to the hook it fails, because the new reader still shows the old patch. With it, both pages are read again and no old code is left.
- Other tests in that file pass, as does `vp run check` on the changed files.
- Not checked: the guide screens on a device or simulator. Passing the guide's head from each stop screen, and the same change in the nitro hook, are type checked but have no test.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
