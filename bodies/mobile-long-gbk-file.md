<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

In `apps/mobile`, a text file of 1 to 8 MB can show replacement characters (�) instead of Chinese or Korean text. To reproduce: make a file whose first 1 MB is plain ASCII and which has GBK text after that, such as a long log or SQL dump, and open it in Files. Everything in Chinese is unreadable, and copying it gives the same.

A file with GBK text in its first 1 MB is fine, because that takes another path. Web decodes the bytes again when UTF-8 fails. Found by comparing past web fixes with the phone apps.

## Change

After the download, text that contains a replacement character is checked again: if the bytes are not valid UTF-8 and read as GBK or CP949, that text is shown. Otherwise the text stays as it was. Files without such a character take the same path as before, and nothing is downloaded twice.

The decoding step is web's. It moved to `packages/shared` so both apps use one copy; web's behaviour does not change.

## Surfaces

- Web / desktop: same behaviour, now uses the shared copy
- Mobile (`apps/mobile`): done
- Nitro (`apps/mobile-nitro`, the future mobile client): not affected, it shows only the first 1 MB of a long file and never downloads the rest
- Shared logic in `client-runtime`: none needed; the helper sits beside the encoding detector in `packages/shared`
- Agents (MCP tool): no new capability

## Scope

Small fix of an obvious display bug, so no issue is linked. #60611 rewrites this download but still reads it only as UTF-8, so whichever lands second needs a small merge.

## Verification

- A temporary test ran the real `useFullFileText` on a 1.1 MB ASCII file with GBK text at the end, from a stand-in `fetch`. Without the change the end of the text is replacement characters; with it the end reads `中文`. A UTF-8 file that really contains `�` is unchanged in both.
- Tests kept: none new. The decoding step is covered by web's existing `fullFileText.test.ts` (4 pass), and `filePreview.test.ts` passes (229).
- Not checked: on a device or simulator, including how long the extra decoding takes there for an 8 MB GBK file. No screenshots were taken.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
