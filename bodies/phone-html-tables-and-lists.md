<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

In the phone app, raw HTML tables and lists written without spaces between tags run together. Open a reply or pull request text that contains:

```html
<table><tr><th>Name</th><th>Size</th></tr><tr><td>api</td><td>12</td></tr></table>
```

It shows `NameSizeapi12`. `<ul><li>one</li><li>two</li></ul>` shows `onetwo`. Web draws a real table and list. Found by comparing past web fixes with the phone apps.

## Change

The app turns HTML into Markdown by dropping the tags it has no Markdown for. Where two cells touch, it now leaves a space, and where two rows, list items or definitions touch, a line break. HTML that already has spaces or new lines between its tags is unchanged.

This keeps the text readable. It does not draw a table grid or list bullets as web does.

## Surfaces

- Web / desktop: already correct, not changed
- Mobile (`apps/mobile`): done
- Nitro (`apps/mobile-nitro`, the future mobile client): not changed. It does not turn HTML blocks into Markdown at all, so this text is missing there rather than run together, and adding that is a feature of its own
- Shared logic in `client-runtime`: rendering only
- Agents (MCP tool): no new capability

## Scope

Small fix for unreadable output, so no separate issue.

## Verification

- New tests in `apps/mobile/src/lib/markdownHtml.test.ts` run a table, a nested list and a definition list through the app's conversion and the real native parser (its WASM build). Without the change all three fail, for example `NameSizeapi12` instead of `Name Size` and `api 12`. With it they pass. A list written over several lines comes out the same before and after.
- The other Markdown tests in `apps/mobile/src/lib` and the pull request description tests pass (153 in total), as does `vp run check` on the changed files.
- Not checked: a device or simulator, so there are no screenshots. The nitro behaviour was read from its source, not run.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
