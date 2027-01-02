<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

On the phone apps, a sent message renumbers the sender's own list. Answer questions 3 and 5 with:

```
3. yes
5. no
```

The bubble shows 3 and 4, so the second answer sits against the wrong question. Web has kept the written numbers since #33820. Found by comparing past web fixes with the phone apps.

## Change

The native renderers count up from a list's first number and take no number per item. Markdown starts a new list when the delimiter changes, so where the written numbers skip, the user message goes to the parser as `3.` then `5)`. All the phone renderers draw either delimiter as `5.`. Agent replies are unchanged.

- Two items on either side of a skip are now two lists, so the space between them can be slightly larger than between other items.
- Selecting and copying the list gives `5.` as drawn. The Copy action still copies the original message.
- A message with two or more numbered lines is parsed one extra time. Others skip it.

## Surfaces

- Web / desktop: already correct, not changed
- Mobile (`apps/mobile`): done
- Nitro (`apps/mobile-nitro`, the future mobile client): done on iOS. Its Android renderer already draws the typed number and keeps doing so
- Shared logic in `client-runtime`: `nativeUserMessageMarkdown`, used by both phone apps
- Agents (MCP tool): no new capability

## Scope

Small fix for an obvious display bug that web already fixed, so no separate issue.

## Verification

- New tests in `apps/mobile/src/lib/markdownDocument.test.ts` run messages through the app's preparation and the real native parser (its WASM build), then count as the native renderers do. With the change turned off, `3. yes / 5. no` gives `[3, 4]` instead of `[3, 5]`, and the skipped, repeated, quoted and nested cases fail too. With it, all pass. A plain 1, 2, 3 list passes both ways.
- New test in `apps/mobile-nitro/src/features/thread/userMessageText.test.ts` fails without the change and passes with it.
- Other tests in those files, `userMessage.test.ts` and `markdownPipeline.test.ts` pass, as does `vp run check` on the changed files.
- Not checked: a device or simulator, so there are no screenshots and the spacing at a skip was not measured. How the native renderers count and draw numbers was read from their source.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
