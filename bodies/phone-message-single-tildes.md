<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

On the phone apps, a sent message with two single tildes can strike out text. Send `compare ~/a and (~/b here`: the bubble drops both tildes and strikes `/a and (`. It needs a second tilde right after punctuation such as `(`, so `~/a to ~/b` was fine. Web has kept single tildes as typed since #35859. Found by comparing past web fixes with the phone apps.

## Change

The native parser has no option to turn single-tilde strikethrough off, so single tildes in the prose of a user message are escaped before it runs. Code, links, bare URLs and `~~double~~` tildes are left alone, and agent replies are unchanged.

- A message with two or more tildes is parsed one extra time. Others skip it.
- Still struck: some tildes that directly touch a bare URL with its own tildes, such as `https://a.dev/~u/~v~`, where the parsers disagree on where the URL ends.

## Surfaces

- Web / desktop: already correct, not changed
- Mobile (`apps/mobile`): done
- Nitro (`apps/mobile-nitro`, the future mobile client): done. Its Android renderer only strikes `~~` and already reads `\~` as a tilde
- Shared logic in `client-runtime`: `nativeUserMessageMarkdown`, used by both phone apps
- Agents (MCP tool): no new capability

## Scope

Small fix for an obvious display bug that web already fixed, so no separate issue.

## Verification

- New test in `apps/mobile/src/lib/markdownDocument.test.ts` runs the message through the app's preparation and the real native parser (its WASM build). With the escaping turned off it fails, because the paragraph holds a strikethrough. With it, it passes. It also checks that `~~old~~` still strikes and that code, `/x/~me/a.ts` paths and URLs are untouched.
- New test in `apps/mobile-nitro/src/features/thread/userMessageText.test.ts` fails without the escaping and passes with it.
- Other tests in those files and `userMessage.test.ts` pass, as does `vp run check` on the changed files.
- Not checked: a device or simulator, so there are no screenshots. The nitro Android behaviour was read from its source.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
