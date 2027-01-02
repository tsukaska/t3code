<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

With a phone app in a language that uses a decimal comma, the control that offers to compact before sending shows "45.3K" where the rest of the app shows "45,3K". To reproduce: set the app to German, return to a long idle chat, and look at the control beside the model. In `apps/mobile` the spoken label has the same fault.

Web passes the formatting locale for context token counts. Found by comparing past web fixes with the phone apps.

## Change

Both phone apps pass the app's formatting locale to `formatTokens` for this control. Without a locale that function always uses English. Nothing now waits, restarts or changes by default.

## Surfaces

- Web / desktop: not affected, web already passes the locale
- Mobile (`apps/mobile`): done
- Nitro (`apps/mobile-nitro`, the future mobile client): done
- Shared logic in `client-runtime`: none needed, rendering only
- Agents (MCP tool): no new capability

## Scope

Small fix of an obvious formatting bug, so no issue is linked.

## Verification

- Temporary tests rendered the real `ThreadComposer` (mobile) and `CompactBeforeSendControl` (Nitro) with everything around them replaced by stand-ins and the formatting locale set to German. Both showed `45.3K` without the change and `45,3K` with it; the mobile spoken label changed the same way.
- Tests kept: none, this is cosmetic. `formatTokens` with a German locale is already covered in `packages/shared/src/usageFormat.test.ts`, which passes.
- Not checked: the control on a device or simulator, and no screenshots were taken.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
