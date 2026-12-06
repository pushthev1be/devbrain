<img src=".claude-plugin/icon.png" alt="" width="56" height="56">

# DevBrain

Persistent memory for your coding agent. It writes down what it fixes and decides
as it works, and reads it back before the next task, so the next session already
knows what broke before, what was decided, and why.

This plugin holds no code. It connects Claude Code to **your own DevBrain
server** over HTTPS, and teaches Claude when to read and write memory. You run
the server, so you hold the data.

## What you get

Your server provides exactly these three tools, and the plugin tells Claude when
to use them:

| Tool | When Claude calls it | What it does |
|---|---|---|
| `get_context` | Starting a non-trivial task | Returns past fixes and decisions for the project, ranked for the task |
| `search_knowledge` | Before debugging an error | Searches saved entries by exact error text or wording |
| `save_entry` | After fixing, deciding or learning something non-obvious | Saves one short entry to your server |

And one command: `/devbrain:search <error>`. Exact error text works best.

## Setup

1. Run a DevBrain server. The server, its Dockerfile and a one-click Render
   blueprint are in [pushthev1be/devbrain](https://github.com/pushthev1be/devbrain).
   It needs a `DEVBRAIN_TOKEN` and, on hosts without a persistent disk, a
   `MONGODB_URI`.
2. Install this plugin. Claude Code asks for two settings:
   - **DevBrain server address**: the whole address, ending in `/mcp`, for
     example `https://devbrain.example.com/mcp`
   - **DevBrain token**: the server's `DEVBRAIN_TOKEN`, stored as a secret
3. Start a new session and run `/mcp`. `devbrain` should show as connected.

## Want it automatic?

This directory build has no hooks, so Claude reads memory because the skill
tells it to, not because a trigger fires. The full build, with a session
briefing, failed-command matching and a local store, is in
[pushthev1be/devbrain](https://github.com/pushthev1be/devbrain).

## Privacy

See [PRIVACY.md](PRIVACY.md). In short: what Claude saves goes to the server
whose address you entered and nowhere else.

## License

MIT
