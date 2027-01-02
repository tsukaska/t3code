<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

On the phone apps, a long pull request comment can show as an empty card with only "Show more". The collapsed card is cut at 1200 characters of Markdown source. Deploy and coverage bots often start a comment with more than that in hidden text, such as `[vc]: #<encoded data>` or `<!-- state ... -->`, so nothing visible is left.

To reproduce, open the timeline of a pull request with such a comment on a phone. Expected: the start of the visible text, as on web (#32283). Found by comparing past web fixes with the phone apps.

## Change

HTML comments and link definitions no longer count toward the 1200 characters. Both apps had their own copy of the cut and now share one.

- The hidden text before the cut is still passed to the Markdown renderer, so a collapsed card of such a comment parses more source than before.
- A link whose definition comes after the cut still shows as brackets until the comment is expanded.

## Surfaces

- Web / desktop: already correct, it cuts after parsing
- Mobile (`apps/mobile`): done
- Nitro (`apps/mobile-nitro`, the future mobile client): done
- Shared logic in `client-runtime`: `collapsedCommentMarkdown`, used by both phone apps
- Agents (MCP tool): no new capability

## Scope

Small fix for an obvious display bug that web already fixed, so no separate issue.

## Verification

- New tests in `packages/client-runtime/src/pullRequestMarkdown.test.ts`. With hidden text counted as before, the two cases with hidden text at the start fail, because the result holds only hidden text. With the change they pass. The plain 1200 character cut, and not splitting an emoji, are covered and unchanged.
- The rest of that file passes, as does `vp run check` on the changed files.
- Not checked: a device or simulator, so there are no screenshots. The comment bodies in the tests are made up in the shape bots use, not copied from a real comment.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
