# Changelog

## 0.1.0

Initial public Marketplace release candidate for the portable FarmDash Hermes plugin:

- Adds a portable, executable-free Hermes plugin (`plugin.json`, `mcp.json`) pinned to the reviewed four-tool anonymous research connector (`https://www.farmdash.one/api/mcp?profile=public-research`, `trust: "untrusted"`).
- Exposes exactly four read-only informational tools (`get_chain_breakdown`, `get_protocol_metadata`, `get_token_prices`, `get_trail_heat`) with strict `additionalProperties: false` schema enforcement and output sanitization on the hosted server.
- Ships ten transport-aware Hermes skill adaptations aligned with FarmDash's canonical 98-tool stdio / 61-tool hosted / 101-capability union inventory, three-dimensional capability readiness (`farmdash.capability-readiness/v2`), privacy and consent disclosures, and prompt-injection defenses.
- Documents FarmDash's expanded Scout discovery quota (`100 requests / 24h` per IP) while keeping wallet, account, payment, preparation, and execution actions disabled in this anonymous public connector.
- Includes deterministic `SHA256SUMS`, `UPSTREAM.json` source provenance, and `contracts/tool-inventory.json`.
