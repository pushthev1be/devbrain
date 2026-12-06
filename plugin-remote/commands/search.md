---
description: Search this project's memory for a past fix, bug or decision. Exact error text works best.
argument-hint: <exact error text or a description>
---

Search DevBrain for: $ARGUMENTS

Call the `search_knowledge` MCP tool. If the text above looks like an error
message, stack trace line or failing command output, pass it verbatim as
`error_pattern` — unmodified, including punctuation and paths, because the
literal form is what matches a stored pattern. Otherwise pass it as the query.

If that tool is not available, say that the DevBrain server is not connected and
that its address and token are in this plugin's settings, and stop.

Then report what came back: for each hit, what it was and what the fix or
decision was, with the id. If the results say none of them is a close match,
say plainly that nothing is stored about this rather than presenting a distant
hit as an answer.
