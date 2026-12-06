<img src=".claude-plugin/icon.png" alt="" width="56" height="56">

# DevBrain

Persistent memory for your coding agent. It writes down what it fixes and decides
as it works, and reads it back before the next task, so the next session already
knows what broke before, what was decided, and why.

This plugin is instructions only: it teaches Claude when to read and write
memory. The memory itself lives on **your own DevBrain server**, which you run
and connect to Claude Code. Without a connected server the plugin does nothing.

## What you get

The plugin adds one skill, which tells Claude when to use memory, and one command,
`/devbrain:search <error>`. Exact error text works best.

## The server's tools

The DevBrain server you host has exactly three tools. All three work only on the
memory stored on that server. None of them reads files or runs commands on your
computer.

| Tool | Reads or writes | What it does | What Claude sends |
|---|---|---|---|
| `get_context` | Reads | Returns past fixes, decisions and rules, ranked for a task | The task in a few words, the project's folder name and path |
| `search_knowledge` | Reads | Finds entries by exact error text, by wording, or by type, category and age | The error text or search words, any filters, the project's folder name and path |
| `save_entry` | Writes | Saves one entry. It can also mark an older entry as replaced or a bug as fixed | The entry's type, title and text, optional tags, category, cause and error text, the id of a related entry, the project's folder name and path |

## Setup

1. Host a DevBrain server at an https address of your own. The source and hosting
   instructions are in [pushthev1be/devbrain](https://github.com/pushthev1be/devbrain).
   You choose its token, `DEVBRAIN_TOKEN`, when you set it up.
2. Install this plugin.
3. Connect your server to Claude Code as an HTTP MCP server named `devbrain`. In a
   terminal, type the whole address of your server's MCP endpoint in place of
   `SERVER_ADDRESS`, from `https://` to `/mcp`, and your token in place of
   `YOUR_TOKEN`:

   ```
   claude mcp add --transport http --scope user devbrain SERVER_ADDRESS --header "Authorization: Bearer YOUR_TOKEN"
   ```

   Only connect a server that you or someone you trust runs.
4. Start a new session and run `/mcp`. `devbrain` should show as connected, with
   the three tools above.

## Privacy

See [PRIVACY.md](PRIVACY.md). In short: what Claude saves goes to the server
you connected. The plugin itself sends nothing.

## License

MIT
