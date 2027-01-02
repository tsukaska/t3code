<!-- claude-projects-attribution: {"github_login":"tsukaska"} -->
_Requested by **Chad** · [project thread](https://claude.ai/code/project/chan_01TPcg4u1bKHnywCPdVQeKKV?thread=cmsg_01TPcg4u1bKHnywCPdVQeKKV1Ye49YLF4fqv4uPiwgKNqH)_

## Problem

Creating an issue on TanStack Source with labels or assignees can succeed and still be reported as a plain failure. Source takes labels and assignees in requests of their own, after the issue exists. If one of those is refused, the caller only sees "Label not found" or a sign-in message, so it retries and files the same issue twice.

To reproduce: let an agent call `create_issue` on a TanStack Source project with a label that Source refuses. The issue exists, but the call fails without naming it.

Expected: the caller learns that the issue exists. Actual: it only learns that something failed.

## Change

The call still fails, because not everything that was asked for was done. The error now gives the address of the created issue and says to set the labels and assignees there instead of creating it again. The reason from Source follows.

This is how creating a private Cursor repository already reports the same half-finished case. The GitHub, GitLab, Forgejo, Jira and Linear trackers send labels and assignees with the issue, so they do not have this problem.

If the labels are refused, the assignees are still not tried, as before; the error covers both. A sign-in or rate limit failure at this point is now a general failure, because a sign-in failure would otherwise replace the text that names the issue.

## Surfaces

- Web / desktop: no screen creates issues
- Mobile (`apps/mobile`): no screen creates issues
- Nitro (`apps/mobile-nitro`, the future mobile client): no screen creates issues
- Shared logic in `client-runtime`: none needed, the error text comes from the server
- Agents (MCP tool): `create_issue` and workflow steps that create issues get the new error

## Scope

A small fix of a clear bug in one file, so no issue was filed.

## Verification

- New test in `TanStackSourceIssueTracker.test.ts` refuses first the labels and then the assignees request after the issue was created.
- Before the change: `expected 'unauthenticated' to equal 'failed'`, and the error does not name the issue. After: it names the issue for both requests.
- All 42 tests in the package pass, and `vp run check` on both files passes.
- Not checked: a real refusal from TanStack Source. The test uses a stand-in for its API.

Built with Claude Opus 5.6 in Claude Code.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DhGdDvHrLRKWHbmkvvpHif
