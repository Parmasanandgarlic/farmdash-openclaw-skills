# FarmDash OpenClaw Skills

## FarmDash for ChatGPT

The [ChatGPT plugin](./chatgpt-plugin) is a public research package pending submission. It reads protocol metadata, chain categories, token price snapshots and Trail Heat scores. It has no wallet, swap, trade or payment tools. The separate MCP server below has a broader catalog.

Build the upload ZIP from the repository root with `python3 build-chatgpt.py`. The build checks the Hermes research inventory and includes only the manifest, MCP connection, skill and icon. Keep the hidden files when copying the plugin.

Public identifiers and ordinary network metadata reach FarmDash. Results can include masked or delayed data. See the [privacy policy](https://www.farmdash.one/privacy). Never supply wallet secrets or account credentials.

Before directory review, check raw Scout results for upgrade links and promotional content, resolve any findings at the source, and record all eight cases in the plugin manifest in ChatGPT. Verify that the three unsupported prompts make no tool calls.

## Public FarmDash MCP server

This repository includes the runnable MIT-licensed FarmDash stdio MCP adapter in [`mcp-server/`](./mcp-server). Its default tool catalog follows the pinned upstream revision in `UPSTREAM.json`. Compare the installed `tools/list` with the live discovery manifest before relying on availability. The adapter calls the FarmDash API without receiving customer private keys.

Build and verify from a clean checkout:

```bash
git clone https://github.com/Parmasanandgarlic/farmdash-openclaw-skills.git
cd farmdash-openclaw-skills
npm ci --prefix mcp-server
npm run build --prefix mcp-server
npm run smoke --prefix mcp-server
node mcp-server/dist/index.js
```

For MCP clients, configure `node` with the absolute path to `mcp-server/dist/index.js`. `FARMDASH_API_KEY` is optional for Scout. The package metadata uses `@farmdash/mcp-server`, but **do not use an npm install command until registry publication is independently verified**. The public source checkout is the current installable surface; no published container image exists for this project.


10 open agent skills for DeFi intelligence on [FarmDash](https://www.farmdash.one/agents) — zero-custody and fail-closed. Skills are read-only unless their documented workflow explicitly reaches a user-authorized preparation/execution boundary. FarmDash skills never ask for private keys or seed phrases.

| Skill | What it does |
|---|---|
| `farmdash-trail-intelligence` | Rank DeFi protocols, airdrops, points programs; Trail Heat + FarmScore inputs; sybil-policy risk |
| `farmdash-signal-architect` | Swap planning with explicitly user-signed payloads (EIP-191/EIP-712) |
| `farmdash-futures-strategist` | Perps planning with explicitly user-signed payloads |
| `farmdash-hedge-warden` | Hedge design and risk guards |
| `farmdash-ledger-keeper` | Portfolio books and position tracking |
| `farmdash-supply-master` | Supply / liquidity stewardship |
| `farmdash-trail-marshal` | Rotation planning across trails |
| `farmdash-wagon-steward` | Wagon (portfolio convoy) stewardship |
| `farmdash-camp-guard` | Safety policy enforcement |
| `farmdash-autonomous-operator` | Supervised operator routines (human-gated) |

`FARMDASH_AGENT_OPERATING_MODEL.md` is the shared operating contract all ten skills run under.

## Install

Copy any skill directory into your agent's skills path (e.g. OpenClaw / Claude Code skills), or point your harness at this repo. Each skill is self-contained: `SKILL.md` (agent manual) + `SKILL.json` (tool manifest).

## Hermes Agent Integration (`hermes-plugin/`)

[`hermes-plugin/`](./hermes-plugin/README.md) is the official portable, executable-free Nous Research Hermes Agent plugin (`v0.1.0`, 25 allowlisted LF files). It bundles zero Python or JavaScript runtime code, zero hooks, and zero credentials; it ships ten Hermes-adapted FarmDash skill guides alongside a single hosted Streamable HTTP MCP endpoint (`https://www.farmdash.one/api/mcp?profile=public-research`) declared with `trust: untrusted`.

- **Exact 4 anonymous read-only tools enabled**: `get_chain_breakdown`, `get_protocol_metadata`, `get_token_prices`, `get_trail_heat`.
- **10 adapted skill families**: `farmdash-trail-intelligence`, `farmdash-signal-architect`, `farmdash-futures-strategist`, `farmdash-hedge-warden`, `farmdash-ledger-keeper`, `farmdash-supply-master`, `farmdash-trail-marshal`, `farmdash-wagon-steward`, `farmdash-camp-guard`, `farmdash-autonomous-operator`.
- **Excluded scope**: Account, private-wallet, trading, signing, and payment tools are excluded from this portable connector; private keys and seed phrases are never requested or transmitted.
- **Pinned Git installation (inspect before enabling)**:

```bash
hermes plugins install https://github.com/Parmasanandgarlic/farmdash-openclaw-skills#hermes-plugin --ref <FULL_40_CHAR_REVIEWED_COMMIT_SHA> --no-enable
hermes plugins enable farmdash
```

Replace `<FULL_40_CHAR_REVIEWED_COMMIT_SHA>` with the exact reviewed commit SHA from this repository (check `git log -1 -- hermes-plugin` or verify `hermes-plugin/SHA256SUMS`). Catalog shorthand (`hermes plugins install farmdash`) is not active until the upstream Nous Research Hermes Marketplace catalog accepts the submission.

- **Platform verification scope**: Exercised on Windows CLI with Hermes `0.23.4` and `0.23.6`. Linux, macOS, Hermes Desktop, and messaging gateways remain unverified.
- **Documentation & disclosures**: [Plugin README](./hermes-plugin/README.md) · [Privacy](./hermes-plugin/PRIVACY.md) · [Security](./hermes-plugin/SECURITY.md) · [Data & Costs](./hermes-plugin/docs/data-and-costs.md).

## API access

- Scout tier: free, keyless (`fd_scout_free`), 100 req/24h per IP (plus expanded Scout commercial access without conferring wallet execution authority). Clients must treat `/api/v1/agent/status` and `/api/v1/agent/onboard` as live runtime truth.
- Pioneer/Syndicate: Bearer `FARMDASH_API_KEY` for higher limits and deep tools.
- MCP manifest: https://www.farmdash.one/.well-known/mcp.json (live discovery; independent of this checkout)
- OpenAPI: https://www.farmdash.one/agents/openapi.yaml (61 primary operations / 82 total across 4 documents)

Commercial disclosure: skills may surface `farmdash.one/go/*` partner routes with mandatory disclosure; never on avoid-verdicts. Details: https://www.farmdash.one/fees.

## License

MIT — see [LICENSE](LICENSE).
