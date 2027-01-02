<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

When adding an environment by remote link fails, the dialog shows why in red text, but a screen reader says nothing. Someone using one hears no answer after pressing Add environment.

To reproduce: open Settings, add an environment with Remote link and a wrong pairing code while a screen reader is on. Expected: the error is read out, as it is for the SSH form in the same dialog.

## Change

The error text is now an alert (`role="alert"`). It looks the same.

## Surfaces

- Web / desktop: done
- Mobile (`apps/mobile`): its pairing form already marks the message as a live region
- Nitro (`apps/mobile-nitro`, the future mobile client): native screen with its own error display; not changed
- Shared logic in `client-runtime`: rendering only
- Agents (MCP tool): no new capability

## Scope

One attribute, same fix as the earlier one for custom model edits. No issue was filed.

## Verification

- New test in `AddEnvironmentDialog.browser.test.tsx` fails a pairing in the real dialog in Chromium and looks for the alert. The pairing answer is mocked.
- Before the change: the error text is visible but `Cannot find element with locator: getByRole('alert')`. After: 4 of 4 tests in the file pass.
- `vp run check` on both files passes.
- Not checked: a real screen reader.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
