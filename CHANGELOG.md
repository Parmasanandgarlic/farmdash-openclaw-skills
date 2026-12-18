# Changelog

All notable changes to **FarmDash Agent OS** (`mcp-server` + OpenClaw skills + `hermes-plugin`) are documented here.

## Unreleased

- Upgraded MCP CI and both Docker stages to Node.js 26.15.1 for [CVE-2026-143945](https://nodejs.org/en/blog/vulnerability/december-2026-json-parse-vulnerability). The standalone server now requires at least 26.15.1 on Node 26.
- Corrected the public mirror provenance for the 12 Hermes files from the canonical explicit-activation update.

## [5.0.2] - 2026-12-02

### Converged
- **Hermes Plugin (`hermes-plugin/`, v0.1.0):** Refined all 10 Hermes skill adaptations (explicit `USER_SIGNED` vs `BOUNDED_AUTONOMOUS` connected-mode boundaries, active LI.FI/Relay vs operator-paused 0x, Hyperliquid main-wallet `ApproveBuilderFee` `f=1` and HIP-3 refusal, isolated connected profiles), keeping the exact 4-tool anonymous `public-research` boundary and `trust: untrusted`, and qualified end-to-end on both Hermes `0.23.4` and `0.23.6` (Windows CLI).
- **OpenClaw Skills Security Metadata & OpenAPI Parity:** Synchronized shared machine-readable `security_metadata` (`farmdash.skill-security/v1`) across all 10 `SKILL.json` manifests, completed explicit `security:` declarations across all operations in `farmdash-signal-architect/openapi.yaml` and `farmdash-futures-strategist/openapi.yaml`, and aligned Futures Strategist Scout entitlement guidance from canonical `ec4204fce886967528c8528e5c5235d8e22a34d0`.

## [5.0.1] - 2026-12-02

### Added
- **Portable Nous Research Hermes Plugin (`hermes-plugin/`, v0.1.0):** Added the reviewed 25-file executable-free Hermes plugin connecting to `https://www.farmdash.one/api/mcp?profile=public-research` (`trust: untrusted`), exposing the exact 4 anonymous read-only tools (`get_chain_breakdown`, `get_protocol_metadata`, `get_token_prices`, `get_trail_heat`) and all 10 adapted FarmDash skill guides with `SHA256SUMS` verification.
- **Public README Hermes Section:** Documented pinned Git installation (`--ref <FULL_40_CHAR_COMMIT_SHA> --no-enable`), exact scope, zero-custody guarantees, and honest platform verification limits.

### Updated
- **Hardened OpenClaw Skills & Stdio MCP Mirror:** Synchronized all 10 OpenClaw skill bundles (`SKILL.md` / `SKILL.json`, readiness v2, privacy/consent/prompt-injection hardening), `FARMDASH_AGENT_OPERATING_MODEL.md`, and the 12 mirrored `mcp-server/` source files from canonical FarmDash `4ff0276357acf89e4f4d7ef26f472cc1263f8146`, updating `UPSTREAM.json` (`60/60` mirrored files verified) and Scout discovery quota (`100 req/24h per IP`).

## [5.0.0] - 2026-11-26

### Added
- **100% Parameter Documentation (Glama TDQS Upgrade):** Added explicit `.describe()` documentation to all 559 input parameters across all 98 registered MCP tools so AI models select and populate parameters with zero ambiguity.
- **Server-Side Schema Validation (`/api/mcp`):** Added structured JSON-RPC `-32602` (`Invalid params`) validation on hosted Streamable HTTP `tools/call` requests for malformed types, EVM/Solana address regexes, enums, bounds, and required execution/wallet/quote inputs.
- **Transparent Tool-Count Discovery:** Added `toolCountExplanation` to `GET /api/mcp` explaining the relationship between scoped hosted HTTP profiles (`research`, `spot-trader`, `futures-trader`, `full` = 61 live callable tools) and the 98-tool standalone stdio manifest.
- **Node 26 LTS Runtime Alignment:** Standardized `Dockerfile`, `package.json`, and `MCP Server CI` on Node `26.13.1`.
- **10 OpenClaw Skill Bundles:** Verified parity across Signal Architect, Futures Strategist, Trail Intelligence, Trail Marshal, Wagon Steward, Autonomous Operator, Camp Guard, Supply Master v3, Hedge Warden, and Ledger Keeper.

### Fixed
- Aligned `get_receipt` (`receiptId`), `get_agent_activity` (`intentId`), and `simulate_swap_execution` (`intentId`) tool descriptions with their exact camelCase schema parameter names.
- Updated `/.well-known/ai-plugin.json` to FarmDash v5.0 with live `solana_balances` and `composer_quote` endpoints.
- Enforced fail-closed zero-custody and capability-readiness invariants across all stdio and Streamable HTTP transports.
