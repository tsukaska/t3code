<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

In the nitro app, a reference link can show as bracketed text that cannot be tapped. It happens when a pull request or issue has an attached image or video on its own line, and its link definition wraps:

```
See [the docs][docs].

![shot](https://example.com/shot.png)

[docs]:
  https://example.com/docs
```

Text with media is drawn in pieces, and each piece gets the definitions found in the whole text. Nitro looked for them one line at a time, so a wrapped one, also inside a quote, was lost. The released app reads them correctly, and web had a related fix in #46772. Found by comparing past web fixes with the phone apps. Wrapped definitions are rare.

## Change

A definition that wraps is now joined onto one line, using the definition reader this file already has. One line definitions are read as before.

## Surfaces

- Web / desktop: already correct, not changed
- Mobile (`apps/mobile`): already correct, it reads definitions from the parsed document
- Nitro (`apps/mobile-nitro`, the future mobile client): done
- Shared logic in `client-runtime`: rendering only
- Agents (MCP tool): no new capability

## Scope

Small fix for a parsing bug, so no separate issue.

## Verification

- New test in `apps/mobile-nitro/src/features/markdown/markdownDocument.test.ts` covers an address on the next line, a label and title that wrap in a quote, definitions inside a code fence, and two definitions in a row. Without the change it fails, finding 2 of the 4 definitions. With it, it passes.
- The rest of that file passes, as does `vp run check` on the changed files.
- Not checked: a device or simulator, so there are no screenshots.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
