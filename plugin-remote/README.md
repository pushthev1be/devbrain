<img src=".claude-plugin/icon.png" alt="" width="56" height="56">

# DevBrain

Persistent memory for your coding agent. It writes down what it fixes and decides
as it works, and reads it back before the next task, so the next session already
knows what broke before, what was decided, and why.

This plugin is instructions only: it teaches Claude when to read and write
memory. The memory itself lives on **your own DevBrain server**, which you run
and connect to Claude Code. Without a connected server the plugin does nothing.

## What you get

Your server provides three tools, and the plugin tells Claude when to use them:

| Tool | When Claude calls it |
|---|---|
| `get_context` | Starting a non-trivial task: ranked history for it |
| `search_knowledge` | Before debugging an error, on the exact error text |
| `save_entry` | After fixing, deciding or learning something non-obvious |

And one command: `/devbrain:search <error>`. Exact error text works best.

## Setup

1. Run a DevBrain server. The server, its Dockerfile and a one-click Render
   blueprint are in [pushthev1be/devbrain](https://github.com/pushthev1be/devbrain).
   It needs a `DEVBRAIN_TOKEN` and, on hosts without a persistent disk, a
   `MONGODB_URI`.
2. Install this plugin.
3. Connect your server. In a terminal, with your own address and token:

   ```
   claude mcp add --transport http --scope user devbrain https://YOUR-SERVER/mcp --header "Authorization: Bearer YOUR_TOKEN"
   ```

   `YOUR_TOKEN` is the server's `DEVBRAIN_TOKEN`. Claude Code keeps it in its own
   settings on your computer. `--scope user` makes the server available in all
   your projects.
4. Start a new session and run `/mcp`. `devbrain` should show as connected.

## Want it automatic?

This directory build has no hooks, so Claude reads memory because the skill
tells it to, not because a trigger fires. The full build, with a session
briefing, failed-command matching and a local store, is in
[pushthev1be/devbrain](https://github.com/pushthev1be/devbrain).

## Privacy

See [PRIVACY.md](PRIVACY.md). In short: what Claude saves goes to the server
you connected. The plugin itself sends nothing.

## License

MIT
