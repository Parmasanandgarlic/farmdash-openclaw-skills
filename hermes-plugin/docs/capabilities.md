# Capability matrix

| Request | Candidate behavior |
| --- | --- |
| Public market research | Discover four informational reads from the configured server. Respect freshness, units and quota. |
| Portfolio, receipts, tax and other account analysis | Explain data requirements. Work from user-approved synthetic or redacted inputs locally. No account access in this package. |
| Futures sizing, yield comparison and hedging | Analyze scenarios with sufficient inputs and explicitly label assumptions. Dedicated venue or paid data calls are unavailable here. |
| Stateful plans, simulations and preparation | Explain required inputs and the service lifecycle. No preparation, reservation or state change. |
| Sign, pay, submit, cancel or reconcile | Financial, authority and payment tools are excluded from the connection. A reported simulation cannot establish settlement. |
| Specialist hire or autopilot | Explain prerequisites. No hiring, scheduling or background operations. |

The inventory records canonical service tools for reference and explicitly marks which are exposed. Venue readiness, entitlement, user consent and signer authority require independent proof.

## Service execution modes

The status below comes from the canonical static implementation contract (`execution-truth.json`). Implementation status is NOT live deployment verification. This package grants no signer, account or execution access.

| Mode | Static implementation status | Hermes release |
| --- | --- | --- |
| `spot.USER_SIGNED` | operational | Disabled |
| `spot.BOUNDED_AUTONOMOUS` | operational | Disabled |
| `futures.USER_SIGNED` | operational | Disabled |
| `futures.BOUNDED_AUTONOMOUS` | operational | Disabled |
| `solana.USER_SIGNED` | operational | Disabled |
| `solana.BOUNDED_AUTONOMOUS` | operational | Disabled |
| `ERC4337_SERVER_SUBMISSION` | operational | Disabled |
| `GENERIC_SERVER_INTENT_EXECUTION` | operational | Disabled |
| `MEE` | operational | Disabled |
| `ACP` | deployment_prerequisite | Disabled |

## Three-dimensional capability readiness (`farmdash.capability-readiness/v2`)

Resolve live deployment configuration and verification at `https://www.farmdash.one/api/v1/agent/status` (static reference: `https://www.farmdash.one/execution-truth-v2.json`). Always reject stale or expired cached readiness evidence (`expires_at <= now`).

| Capability | Implementation | Static config | Static availability |
| --- | --- | --- | --- |
| `spot.market_quote` | `implemented` | `unknown` | `unknown` |
| `spot.simulation` | `implemented` | `unknown` | `unknown` |
| `spot.composer_quote` | `implemented` | `unknown` | `unknown` |
| `spot.preparation` | `implemented` | `unknown` | `unknown` |
| `spot.receipt_verification` | `implemented` | `unknown` | `unknown` |
| `spot.USER_SIGNED` | `implemented` | `unknown` | `unknown` |
| `spot.BOUNDED_AUTONOMOUS` | `implemented` | `unknown` | `unknown` |
| `futures.market_read` | `implemented` | `unknown` | `unknown` |
| `futures.order_submission` | `implemented` | `unknown` | `unknown` |
| `futures.USER_SIGNED` | `implemented` | `unknown` | `unknown` |
| `futures.BOUNDED_AUTONOMOUS` | `implemented` | `unknown` | `unknown` |
| `solana.quote_preview` | `implemented` | `unknown` | `unknown` |
| `solana.wallet_balances` | `implemented` | `unknown` | `unknown` |
| `solana.USER_SIGNED` | `implemented` | `unknown` | `unknown` |
| `solana.BOUNDED_AUTONOMOUS` | `implemented` | `unknown` | `unknown` |
| `ERC4337_SERVER_SUBMISSION` | `implemented` | `unknown` | `unknown` |
| `GENERIC_SERVER_INTENT_EXECUTION` | `implemented` | `unknown` | `unknown` |
| `MEE` | `implemented` | `unknown` | `unknown` |
| `ACP` | `implemented` | `unknown` | `unknown` |
| `WEBHOOK_DELIVERY` | `implemented` | `unknown` | `unknown` |
| `X402_NATIVE_SETTLEMENT` | `implemented` | `unknown` | `unknown` |
| `X402_LEGACY_RECEIPT_PROOF` | `implemented` | `unknown` | `unknown` |
| `DURABLE_REPORT_PURCHASE_NEW_SALE` | `implemented` | `unknown` | `unknown` |
| `DURABLE_REPORT_RECOVERY` | `implemented` | `unknown` | `unknown` |
