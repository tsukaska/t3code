<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

On the phone apps, Move up or Move down can be disabled for a pinned thread that web can move.

It takes three things at once: two pins from different machines that share the same saved order key (machines choose these keys on their own), a pin you want to move between those two, and another pinned thread whose machine is offline.

Expected: the move works, since it does not involve the offline machine. Actual: it is unavailable, because the phone wants to rewrite the keys of every pin, including the offline one.

## Change

The shared move planner now gets the list of threads it may write, as web already passes it. With that, it gives new keys only to the pins on one side of the tie. The check that enables Move up and Move down asks the same planner when two neighbors share a key. Other rows keep the fast check.

This also applies to the Active section, and to ties where every machine is online: fewer threads are rewritten there than before, as on web.

It also corrects that step for lists with groups. A group's threads list together even when one of them has no saved place or a later one. The planner read its limits only from the direct neighbors, so a thread could land above or below the wrong group. It now reads them from the whole list. Web uses the same function, so this also applies there.

Known gaps, from a random check of about 133,000 Active moves with groups and many tied keys:

- Active always lists groups above ungrouped threads, so a move across that line saves new places and changes nothing on screen. About 17,400 of these moves were enabled before this change; 382 more are enabled with it. #71015 disables all of them.
- 11 moves inside a group put an unarranged member of that group in a different slot, where before this change the move was right or unavailable.

The same check found no wrong move for pins or for lists without groups.

## Surfaces

- Web / desktop: the offline case was already correct; the limits near groups are corrected through the shared function
- Mobile (`apps/mobile`): done through the shared planner
- Nitro (`apps/mobile-nitro`, the future mobile client): done through the shared planner
- Shared logic in `client-runtime`: done
- Agents (MCP tool): no new capability

JavaScript only, so the `apps/mobile` native fingerprint does not change.

## Scope

The planner option was added for web and the phone apps never passed it. Found by comparing past web fixes with the phone apps. No issue was filed.

## Verification

- New test in `threadOrderAvailability.test.ts` moves a pin between two pins with equal keys while a third machine is offline, applies the result and sorts the list again.
- Before the change: no move, `[a, b, moved, offline]` instead of `[a, moved, b, offline]`. After: the pin lands between them, the offline pin gets no write, and Move up is enabled. 4 of 4 tests in the file pass.
- Another new test moves a pin between two tied pins below a group. Without the corrected limits: `['a', 'lead', 'member', 'moved', 'b']` instead of `['lead', 'member', 'a', 'moved', 'b']`. With them it passes.
- A random script outside the repo compared about 530,000 moves before and after this change with the intended order.
- The existing test in that file, which compares the enabled state with the planner over 4,000 random lists, still passes, as do the other tests that use the planner in `apps/mobile`, `client-runtime` and the web sidebar.
- `vp run check` on the three files passes.
- Not checked: either app on a phone or simulator. Nitro has no tests for this, so it is covered only through the shared function.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
