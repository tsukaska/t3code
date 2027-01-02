<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

When the host refuses a pull request or issue action on a phone, the alert starts with internal English text. To reproduce: open a pull request in either mobile app, merge it while branch protection blocks it, and read the alert. It says "Pull request operation runAction failed: Merge blocked…" instead of only the reason. Issue comments and edits do the same with "Issue operation comment failed: …".

The web pull request panel already removes this lead. Found by comparing past web fixes with the phone apps.

## Change

`errorDisplayMessage` in `client-runtime` now removes the lead, and the web panel uses the same helper instead of its own pattern. In `apps/mobile`, issue actions, "Load more" on issues, and failed queries showed the raw `message`; they now use `errorDisplayMessage`.

A side effect: failed queries in `apps/mobile` now show an error's translated text when it carries one, as web and Nitro already do. The error's own `message` is unchanged, so logs keep the operation name.

## Surfaces

- Web / desktop: done (shared helper; toasts that use the shared error text also lose the lead)
- Mobile (`apps/mobile`): done
- Nitro (`apps/mobile-nitro`, the future mobile client): done (its alerts already go through the shared function)
- Shared logic in `client-runtime`: `errorDisplayMessage`
- Agents (MCP tool): none needed, rendering only

## Scope

Small fix of an obvious text bug, so no issue is linked.

## Verification

- New case in `packages/client-runtime/src/state/runtime.test.ts` uses the two real error classes. Without the change it fails with `Received: "Pull request operation runAction failed: Merge blocked by branch protection."`. With it, all 36 tests in the file pass.
- Temporary tests called the real `issueCommandError` and `formatEnvironmentQueryError` (mobile) and `commandError` and `formatQueryError` (Nitro) with these errors: each returned only the reason. They are not kept.
- The web pull request detail tests (49) and the mobile pull request list and diff tests (8) pass.
- Not checked: the alerts on a device or simulator, and no screenshots were taken.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
