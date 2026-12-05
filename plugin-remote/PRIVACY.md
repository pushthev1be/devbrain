# Privacy

This plugin contains no code and collects nothing itself.

- **Where data goes.** Entries Claude saves, and the queries it searches with,
  are sent over HTTPS to the DevBrain server URL you enter in the plugin's
  settings, and to no other address. Whoever runs that server holds the data.
  If you run it yourself, that is you.
- **Your token.** The token you enter is stored by Claude Code as a secret and
  sent only to that server, in the Authorization header.
- **What is saved.** Short records Claude writes: what broke, how it was fixed,
  what was decided. The server redacts common secret formats (API keys, tokens,
  connection strings) before storing anything.
- **No analytics.** Neither the plugin nor the server sends telemetry to the
  DevBrain authors.
- **Deleting data.** Delete entries from your server's database, or shut the
  server down.

Questions: https://github.com/pushthev1be/devbrain/issues
