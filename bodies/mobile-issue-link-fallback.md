<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

On `apps/mobile`, when an issue cannot be loaded, the issue screen shows an error and its menu has no "open on the tracker", copy link or share action, although the app knew the issue's web address.

To reproduce: open an issue from a linked-issue badge on a thread row, from a workflow run, or from the "referenced in" line of another issue, while the tracker read fails (signed out or offline tracker) and nothing is cached.

Expected: the menu still offers the issue's web page, as it does when the issue is opened from a link.

## Change

The issue screen already falls back to a `url` in its route parameters. These three callers held the address but did not pass it. Now they do.

## Surfaces

- Mobile (`apps/mobile`): done here.
- Nitro (`apps/mobile-nitro`, the future mobile client): already passes the address in all three places.
- Web / desktop: already does this for a workflow run (#58914). I did not recheck its other callers.
- Shared logic and agents (MCP tool): not affected.

## Scope

A small fix, three lines. Found by comparing past web fixes with the phone apps. I know of no separate issue.

## Verification

Temporary tests mounted the real thread row, the real issue screen and the real workflow opener with stand-in components, pressed each link, and read the route parameters.

- Before: 3 failed, each missing `"url": "https://tracker.example/acme/shop/issues/7"`.
- After: 3 passed.

No test is kept, because each would only repeat one passed field. `vp run check` passes on the changed files.

Not checked: a phone or simulator, and the error screen's menu with a real failing tracker. That the menu uses the address comes from reading the code.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
