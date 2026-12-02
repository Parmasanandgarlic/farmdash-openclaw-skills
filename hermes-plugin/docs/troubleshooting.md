# Troubleshooting

An unknown profile, unexpected tool list or changed tool schema calls for disabling the connection and checking the reviewed version with the maintainer. Do not switch to the unfiltered server. A replaced farmdash entry in Hermes settings can change the remote and trust level. Resolve the name collision in an isolated Hermes profile before use.

| Response | Interpretation and next step |
| --- | --- |
| 401 | Identity or credentials required. End the anonymous operation. |
| 402 | Commercial access or remaining quota required. Report the challenge and stop. |
| 403 | Scope or policy denial. Report the exact restriction. |
| 429 | Rate limit. Honor the service retry window. |
| Unavailable or stale | Record source, last observed time and missing fields. Report an incomplete result. |
| Timeout or cancellation | End the request and report the uncertain result. An HTTP success alone provides no transaction receipt. |

A pinned Git install on Hermes 0.23.4 requires an explicit new pin to update. Review the new export and disable the old package first. Use `hermes plugins install "<same-source>#hermes-plugin" --force --ref NEW_REVIEWED_COMMIT --no-enable`, validate the effective server and then enable it. Keep the previous reviewed commit for rollback. A native MCP entry called farmdash can replace both the URL and the untrusted setting. An empty Hermes profile avoids that collision.

Remove or disable the package through the Hermes plugin manager. Existing remote accounts and authorizations have their own revocation controls.
