<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

On the phone apps, a sent message loses the spaces typed at the start of its lines. Send this without a code fence:

```
const a = {
  b: 1,
    c: 2
}
```

The bubble shows every line flush left. Pasted code, YAML and nested notes look flat, although the agent received them as typed. Web has kept these spaces since #38079. Found by comparing past web fixes with the phone apps.

## Change

CommonMark drops whitespace at the start of a paragraph line. Before a user message goes to the native parser, that whitespace is now turned into no-break spaces, which the parser keeps. It reuses web's existing rules, so list indentation, quote markers and code blocks stay untouched, and agent replies are unchanged.

- Copying part of a bubble by selecting text can now carry no-break spaces at the line start. Before, the copied text had no indentation at all. The Copy action still copies the original message.
- A message with an indented line or a quote is parsed one extra time. Others skip it.
- Nitro on Android is not fixed: its own renderer trims each line in Kotlin. This only matters there when the message also contains Markdown, since other messages are drawn as plain text and keep their spaces.

## Surfaces

- Web / desktop: already correct, not changed
- Mobile (`apps/mobile`): done
- Nitro (`apps/mobile-nitro`, the future mobile client): done on iOS; Android needs a native change, see above
- Shared logic in `client-runtime`: `nativeUserMessageMarkdown`, used by both phone apps
- Agents (MCP tool): no new capability

## Scope

Small fix for an obvious display bug that web already fixed, so no separate issue.

## Verification

- New test in `apps/mobile/src/lib/markdownDocument.test.ts` runs the message through the app's preparation and the real native parser (its WASM build). With the conversion turned off it fails: `b: 1,` instead of `  b: 1,`. With it, it passes. It also covers lists, quotes, code fences and images.
- New test in `apps/mobile-nitro/src/features/thread/userMessageText.test.ts` fails the same way without the conversion and passes with it.
- Existing tests in those files, `userMessage.test.ts`, `markdownPipeline.test.ts` and `threadFindText.test.ts` pass, as does `vp run check` on the changed files.
- Not checked: a device or simulator, so there are no screenshots, and text selection was not tried.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
