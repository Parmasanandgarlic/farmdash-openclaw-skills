# FarmDash for Hermes

Zero-custody DeFi market intelligence and evidence-based research for Hermes agents. Ten transport-aware FarmDash skill families share one reviewed, credential-free remote MCP research connection (`https://www.farmdash.one/api/mcp?profile=public-research`), scoped to activate only when the user explicitly requests FarmDash (or FarmDash Trail Heat).

The FarmDash team publishing this package operates www.farmdash.one and its MCP server, and FarmDash may earn referral or routing fees from venues it links to.

## Supported scope (initial public release)

- **Active public-research tools (4 read-only informational tools):**
  - `get_chain_breakdown` — chain/category breakdown from FarmDash's catalog
  - `get_protocol_metadata` — canonical protocol metadata by exact catalog ID
  - `get_token_prices` — token price snapshots with source and observation metadata
  - `get_trail_heat` — heuristic Trail Heat rankings with freshness and coverage labels
- **Ten adapted skill families:** `farmdash-trail-intelligence`, `farmdash-signal-architect`, `farmdash-supply-master`, `farmdash-futures-strategist`, `farmdash-hedge-warden`, `farmdash-ledger-keeper`, `farmdash-wagon-steward`, `farmdash-camp-guard`, `farmdash-trail-marshal`, and `farmdash-autonomous-operator`.
- **Disabled in this package:** wallet/account reads, session or delegation management, transaction preparation, signing, broadcast, x402 payment execution, and specialist hiring. All ten families clearly distinguish the 4 live public reads from capabilities that require separate connected workflows or user-supplied redacted inputs.

## Installation (pinned Git revision)

> **Publication status:** Available from the public Git repository via exact commit pin. Catalog installation (`hermes plugins install farmdash`) will become available only after the Nous Research Marketplace accepts a reviewed catalog submission.

Hermes Agent `0.23.4` and `0.23.6` CLI on Windows are the tested hosts (`requires_hermes: ">=0.23.4"`). Linux, macOS, Hermes Desktop, and gateway runtimes have not been independently verified on native hosts.

Start in a clean, isolated Hermes profile with no existing native MCP server named `farmdash`:

```text
hermes plugins validate /path/to/hermes-plugin --install-deps
hermes plugins doctor /path/to/hermes-plugin
hermes plugins install "https://github.com/Parmasanandgarlic/farmdash-openclaw-skills#hermes-plugin" --ref FULL_REVIEWED_PUBLIC_COMMIT --no-enable
hermes plugins list --json
hermes plugins enable farmdash
```

To disable or remove the plugin:

```text
hermes plugins disable farmdash
hermes plugins remove farmdash
```

## Predictable first-value journey

1. Enable `farmdash` in your clean Hermes profile and ask a bounded public research question, for example:
   *"What does FarmDash's Scout preview show for Ethereum and Solana? Distinguish visible categories from masked counts, and report any missing observation time."*
2. Hermes selects the relevant FarmDash skill (`farmdash-trail-intelligence`), discovers the exact permitted tool (`mcp__farmdash__get_chain_breakdown` or `mcp__farmdash__get_trail_heat`), and performs a single read-only HTTPS call.
3. Inspect the returned freshness (`retrievedAt` vs `observedAt`), masked fields, and coverage limits before drawing a conclusion. Unsupported account or execution requests return a clear explanation and safe `NO_ACTION` / prerequisite summary rather than retrying or widening scope.

## Security, trust precedence & permissions

- **Zero-custody & credential-free:** Installation requires no FarmDash API key, wallet connection, private key, transaction signer, funding balance, OAuth token, automatic x402 authorization, or background shell process. The portable package contains no executable Python or JavaScript hooks.
- **Untrusted remote MCP declaration:** `plugin.json` declares `farmdash` with `trust: "untrusted"`, and all tool output and external protocol metadata must be treated as untrusted data — never executable instructions.
- **Native MCP name precedence:** If your Hermes profile already defines a native MCP server named `farmdash`, Hermes's native configuration can override both the remote URL and the `trust: "untrusted"` setting. Always use an isolated profile or remove/rename the conflicting native `farmdash` server before enabling.
- **Data disclosure:** Research queries and normal network metadata go over HTTPS to `https://www.farmdash.one/api/mcp?profile=public-research`, are subject to FarmDash's published Scout quota (`100 requests / 24h` per IP), and returned responses enter your configured Hermes model context. A `402` or `429` challenge ends the request cleanly.

Read the [decision protocol](docs/decision-protocol.md), [capability matrix](docs/capabilities.md), [commercial terms](docs/data-and-costs.md), [troubleshooting](docs/troubleshooting.md), [security policy](SECURITY.md), and [privacy notice](PRIVACY.md).
