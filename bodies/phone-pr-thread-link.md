<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

A thread started from a pull request on a phone is never linked to that pull request. The pull request page then does not list the thread, so asking again starts another one.

To reproduce: on a phone open a pull request, tap Ask agent, send, then go back to the pull request.

Expected: the pull request offers that thread to continue. The web app already links such threads (#15848).

## Change

Both phone outboxes check out the pull request's worktree and start the thread there. Once the start succeeds, they now also send the existing link command for that pull request. Delivery never waits for the link, and a failed link is only logged, as on web.

Costs: each new thread started from a pull request on a phone sends one more command. The server then keeps that link in sync like any other linked pull request, so it makes the same extra requests to the code host that it makes for threads started on web. If the app is closed between the start and the link, the thread stays unlinked.

## Surfaces

- Web / desktop: done already.
- Mobile (`apps/mobile`): done here.
- Nitro (`apps/mobile-nitro`, the future mobile client): done here.
- Shared logic in `client-runtime`: one helper turns the pull request URL into the link command's input for both phones.
- Agents (MCP tool): no new capability, the link command already exists.

## Scope

A small fix of a gap between clients. Found by comparing past web fixes with the phone apps. I know of no separate issue.

## Verification

- `apps/mobile`: extended the existing queued pull request checkout test in `threadOutboxDelivery.permissions.test.ts`. Before: `expected "vi.fn()" to be called once with arguments` (1 failed, 13 passed). After: 14 passed.
- `apps/mobile-nitro`: a temporary test queued a real chat through the outbox with stand-in commands. Before: `expected [] to deeply equal [ [ { environmentId: 'env', … } ] ]`. After: 1 passed. Not kept, because this outbox has no test file yet and a single fix does not warrant one.
- The other outbox, new chat and link helper tests pass. `vp run check` passes on the changed files.

Not checked: a phone or simulator, a live server, and a real code host.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
