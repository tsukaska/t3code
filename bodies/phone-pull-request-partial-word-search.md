<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

On the phone apps, typing part of a word in the pull request search removes a pull request that was just on the screen. It comes back only once the whole word is typed. Web keeps it listed.

To reproduce:
1. Open Pull Requests on a phone with a GitHub project. Have a pull request in the list titled, for example, "Composer keeps its draft".
2. Type `compos`.

Expected: the pull request stays in the results. Actual: it disappears, because GitHub's search matches whole words and the phone shows only what GitHub returned.

## Change

After the host answers a search, the phone adds the rows it had already loaded for the same list that match the typed text. Web has done this since an earlier fix.

- No new requests to the host: only rows already in memory are read.
- While a search is open, those added rows are as old as the list was when you started typing. Actions you take on them in the app still update them.
- If you add a filter such as `author:` while typing text, the list without text was never loaded for that filter, so results are the host's alone, as today.

## Surfaces

- Web / desktop: already correct
- Mobile (`apps/mobile`): done
- Nitro (`apps/mobile-nitro`, the future mobile client): done
- Shared logic in `client-runtime`: one function that adds the missed rows, used by both phone apps
- Agents (MCP tool): no new capability

JavaScript only, so the `apps/mobile` native fingerprint does not change.

## Scope

Web had this bug and it was fixed there only. Found by comparing past web fixes with the phone apps. No issue was filed.

## Verification

- New test in `apps/mobile/src/features/pull-requests/usePullRequestList.test.tsx` runs the real hook with a host that answers nothing for `compos` and one matching loaded row, then closes that pull request.
- Before the change: `expected [] to deeply equal [ 1 ]`. After: 3 of 3 tests in the file pass.
- The same check was run once against the real Nitro hook with its app state mocked, with the same failure before and a pass after. That app has no setup for hook tests, so it is not in this PR.
- The existing pull request list tests in `client-runtime`, `apps/mobile` and `apps/mobile-nitro` pass, and so does `vp run check` on the touched files.
- Not checked: either app on a phone or simulator, and GitHub's own search. That GitHub matches whole words comes from the earlier web fix.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
