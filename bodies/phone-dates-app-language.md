<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

When the app's language differs from the phone's, dates and times inside translated text stay in the phone's language. To reproduce: on an English phone, set T3 Code to German and open scheduled tasks, or a thread stopped by a usage limit. The German sentence contains "Dec 1" and "8:05 PM".

Web formats these with the app's language. Found by comparing past web fixes with the phone apps.

## Change

The affected calls passed no locale, which means the phone's. They now pass the app's formatting locale, which both apps already have. This covers scheduled tasks, usage-limit cards, the usage account page, a failed turn's row in `apps/mobile`, a client's paired date, when a review guide started, the next reconnect time, the startup crash list, and Nitro's linked-machine date.

Not checked on a device: whether a person who turned on 24-hour time under an English (US) region now sees AM/PM in these places. The calls no longer use the system's default locale, and the phone's own clock setting is not passed.

## Surfaces

- Web / desktop: not affected, web already passes the locale
- Mobile (`apps/mobile`): done
- Nitro (`apps/mobile-nitro`, the future mobile client): done for the same screens; its chat timeline times are left for a separate fix because they use one shared formatter
- Shared logic in `client-runtime`: none needed, rendering only
- Agents (MCP tool): no new capability

Home Screen widgets still use the phone's language, and pull request line counts are left to #70415.

## Scope

Small fix of an obvious bug, so no issue is linked. It touches many files because each screen made its own call; each change is one argument.

## Verification

- New cases in `scheduledTaskDraft.test.ts` (mobile) and `scheduledTaskForm.test.ts` (Nitro) format a run with a German locale. Without the change both fail with `Received: "Next run Dec 1 at 8:05 PM"`. With it they pass (11 and 16 tests in those files), showing "1. Dez." and "20:05".
- The existing mobile tests for the scheduled tasks screen and the usage-limit card (17) pass.
- Not checked: the other screens were type-checked but not rendered, nothing was run on a device or simulator, and no screenshots were taken.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
