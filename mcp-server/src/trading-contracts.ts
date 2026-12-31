import { z } from 'zod';

// The stdio SDK serializes these schemas in tools/list. The hosted manifest
// takes the same declarations from the checked runtime dump. Preserve additional
// provider evidence while requiring the fields a trading client acts on.
const number = z.number();
const text = z.string();
const bool = z.boolean();
const object = z.looseObject;
const evidence = object({});
const mode = z.enum(['USER_SIGNED', 'BOUNDED_AUTONOMOUS']);
const risk = object({ shouldHalt: bool, haltReasons: z.array(text).optional(), flags: z.array(evidence) });
const fundingRow = object({
  coin: text, fundingRate: number.describe('Hourly fraction'), annualizedRate: number.describe('Annual fraction'),
  predictedRate: number.describe('Hourly fraction. Repeats current funding when hasPrediction is false.'),
  crossVenueDelta: number, openInterest: number, isArbOpportunity: bool, arbDirection: text.nullable(),
  fundingScreen: object({
    hasPrediction: bool, peerCount: number, reason: text, annualizedRatePct: number,
    receivingPerpSide: z.enum(['long', 'short']).nullable(), grossCarry72hBps: number,
    forecastCarry72hBps: number.nullable(), modeledRoundTripFeeBps: number, remainingCostBudget72hBps: number.nullable(),
  }),
});
const recovery = { clientOrderId: text.nullish(), recoveryVersion: number.optional() };
const activityIdentity = { orderId: number, coin: text, side: z.enum(['buy', 'sell']), price: text, timestamp: number };
const identity = {
  agentAddress: text, accountAddress: text, coin: text, size: text.describe('Decimal base asset quantity'),
  price: text.describe('USD per unit'), intentHash: text, nonce: number, expiresAt: number,
  signedAction: object({ orders: z.array(object({ c: text.optional() })) }),
};
const confirmation = object({
  ok: z.literal(true), preparationId: text, txSignature: text, wallet: text,
  status: z.enum(['SUBMITTED_BY_USER', 'CONFIRMED', 'FINALIZED_RECONCILED']),
  settlementStatus: z.enum(['pending', 'confirmed']), finalized: bool, reconciled: bool,
  finality: text, slot: number.nullish(), idempotent: bool.optional(), retryable: bool.optional(),
  actualInputDelta: text.optional(), actualOutputDelta: text.optional(), minimumOutputSatisfied: bool.optional(),
  networkFeeLamports: number.optional(), treasuryFeeCollectedLamports: number.optional(),
}).refine(value => {
  const done = value.status === 'FINALIZED_RECONCILED';
  return value.finalized === done && value.reconciled === done && (value.settlementStatus === 'confirmed') === done;
}).meta({
  oneOf: [
    { properties: { status: { const: 'FINALIZED_RECONCILED' }, finalized: { const: true }, reconciled: { const: true }, settlementStatus: { const: 'confirmed' } } },
    { properties: { status: { enum: ['SUBMITTED_BY_USER', 'CONFIRMED'] }, finalized: { const: false }, reconciled: { const: false }, settlementStatus: { const: 'pending' } } },
  ],
});

export const tradingOutputs: Readonly<Record<string, z.ZodObject>> = {
  get_swap_quote: object({
    quoteKind: z.enum(['market_estimate', 'firm_quote']), executionReady: bool,
    unsigned: z.literal(true), broadcast_by_farmdash: z.literal(false),
    execution_boundary: object({ farmdash_broadcasts_transaction: z.literal(false), simulation_required: z.literal(true) }),
    estimatedInputUsd: number.nullish(), estimatedOutputUsd: number.nullish().describe('Input USD value before costs. Never executable output.'),
    outputBasis: z.literal('input_value_before_costs').optional(), estimatedRoutingFeeUsd: number.nullish(),
    priceUnknown: bool.optional(), volumeUnknown: bool.optional(), feeTierBps: number.optional(), liquidityConfirmed: bool.optional(),
    intentId: text.optional().describe('Firm quote reuse ID'), selectedProvider: text.optional(), expiresAt: text.optional(),
    reused: bool.optional(), operationOutcome: text.optional(),
    firmQuote: object({
      estimatedOutput: text.describe('Output base units'), feeAmountUSD: text, feeBps: number,
      gasEstimateUsd: number.nullish(), bridgeFeeUsd: number.nullish(), minBuyAmount: text.nullish(),
    }).optional(),
    riskReport: risk.nullish(),
    simulationRequirements: object({ intent_id: text.describe('Pass as simulation intentId'), valid_for_execution: bool }).optional(),
  }).meta({ oneOf: [
    { properties: { quoteKind: { const: 'market_estimate' }, executionReady: { const: false } },
      required: ['estimatedInputUsd', 'estimatedOutputUsd', 'estimatedRoutingFeeUsd', 'outputBasis'] },
    { properties: { quoteKind: { const: 'firm_quote' } }, required: ['intentId', 'simulationRequirements', 'firmQuote', 'expiresAt'] },
  ] }),
  run_risk_sentinel: object({
    ok: z.literal(true), mode: z.enum(['manual', 'quoted']),
    shouldHalt: bool.optional(), flags: z.array(evidence).optional(), health: evidence.nullish(),
    netEdge: object({ netEdgeUsd: number.nullish(), positive: bool.nullish(), gasUnknown: bool.optional() }).optional(),
    riskReport: risk.optional(), quotePreview: evidence.optional(),
  }).meta({ oneOf: [
    { properties: { mode: { const: 'manual' } }, required: ['shouldHalt', 'netEdge', 'flags'] },
    { properties: { mode: { const: 'quoted' } }, required: ['riskReport', 'quotePreview'] },
  ] }),
  confirm_swap: object({
    ok: z.literal(true), feeEventId: text, settlementStatus: z.literal('confirmed'),
    confirmations: number.optional(), idempotent: bool.optional(),
    executionReconciliation: object({
      originStatus: text, destinationStatus: text, crossChain: bool.nullable(), feeTransferVerified: bool,
      swapFulfillmentStatus: text, confirmations: number, observedOutputRaw: text.nullable(),
    }).optional(),
  }),
  confirm_solana_swap: confirmation,
  scan_funding_rates: object({
    ok: z.literal(true), arbOpportunities: z.array(fundingRow), highFunding: z.array(fundingRow),
    totalScanned: number, arbOpportunityTotal: number, arbOpportunitiesTruncated: bool,
    highFundingTotal: number, highFundingTruncated: bool, bounded: bool,
    limits: object({ arbOpportunities: number, highFunding: number }),
    methodology: object({ predictionCount: number, rateUnits: text, coverage: text, costBudget: text }),
    timestamp: number.describe('Unix milliseconds'),
  }),
  get_futures_account: object({
    ok: z.literal(true), account: object({
      accountAddress: text, equity: text.nullable(), totalNotionalPosition: text.nullable(), aggregateLeverage: text.nullable(),
      maintenanceMarginRatioPct: number.nullable(), maintenanceMarginHeadroomUsd: number.nullable(),
    }),
    positions: z.array(evidence), risk: object({ isTradingHalted: bool, haltReason: text.nullish(), isReducedSize: bool }),
    activity: object({
      openOrders: z.array(object({ ...activityIdentity, remainingSize: text })),
      recentFills: z.array(object({ ...activityIdentity, size: text, fillId: number })), truncated: bool,
    }).optional(),
  }),
  calculate_position_size: object({
    ok: z.literal(true),
    warnings: z.array(object({ code: text, message: text })),
    sizing: object({
      positionSize: number.describe('Base asset quantity before fees'), positionValueUsd: number, marginRequired: number,
      leverage: number, riskAmount: number.describe('USD before fees'), riskPercent: number.describe('Fraction of equity'),
      stopDistance: number, rewardRiskRatio: number,
    }),
    diagnostics: object({
      direction: z.enum(['long', 'short']), minStopFloorApplied: bool, effectiveStopDistancePct: number,
      feeScenario: object({
        stopExceedsBudget: bool.describe('Re-size if true. Modeled loss excludes slippage, gaps and funding.'),
        riskBudgetUsd: number, stopLossUsd: number, feePerFillBps: number, targetPnlUsd: number.nullable(),
        budgetNotionalUsd: number, minimumOrderUsd: number, meetsMinimumOrder: bool,
        budgetQuantity: text.nullable().describe('Precision-checked decimal quantity, unavailable without verified market limits'),
        roundedNotionalUsd: number.nullable(), roundedStopLossUsd: number.nullable(), assumptions: text,
      }),
    }),
  }),
  prepare_perp_order: object({
    ok: z.literal(true), state: z.literal('READY_FOR_LOCAL_SIGNATURE'), executionMode: mode,
    preparation: object({ ...identity, ...recovery }), typedData: evidence, executeRequest: object(identity),
  }),
  execute_perp_order: object({
    ok: z.literal(true), state: z.enum(['fully_filled', 'partially_filled', 'zero_fill', 'resting_unfilled', 'unknown']),
    executionMode: mode, controlActionId: text, intentHash: text, orderId: number.nullable(), ...recovery,
    order: object({
      accountAddress: text, coin: text, size: text, price: text, side: text, reduceOnly: bool,
      builderFee: object({ basisPoints: number, appliesTo: z.literal('filled_notional_only') }),
    }), result: evidence,
  }),
  cancel_perp_order: object({
    ok: z.literal(true), state: z.literal('accepted').describe('Application acknowledgement only. Reconcile each order.'),
    executionMode: mode, controlActionId: text, intentHash: text,
    cancellation: object({ orderIds: z.array(number), perOrder: z.array(object({ orderId: number, status: z.literal('success') })) }),
    reconciliation: object({ required: z.literal(true), endpoint: text, orderIds: z.array(number) }),
  }),
  reconcile_perp_order: object({
    ok: z.literal(true), reconciliation: object({
      orderId: number, intentHash: text.nullable(), clientOrderId: text.nullable(),
      state: z.enum(['submitted', 'resting', 'partially_filled', 'fully_filled', 'canceled', 'venue_canceled', 'rejected', 'unknown', 'ambiguous']),
      terminal: bool, reason: text.nullable(), filledSize: number, filledNotional: number,
      avgFillPrice: number.nullable(), venueFee: number, venueFeeToken: text.nullable(), fillCount: number, fills: z.array(evidence),
    }),
    builderFees: object({ state: text, builderFeeTotal: text.nullable(), feeToken: text.nullable() }),
    durableEvidence: object({ recorded: z.literal(true) }),
  }),
};

export function tradingInput(name: string, shape: z.ZodRawShape) {
  const input = Object.keys(shape).length ? z.object(shape) : z.strictObject(shape);
  if (name === 'confirm_swap') {
    const session = ['sessionId', 'sessionToken'];
    const proof = ['signature', 'nonce'];
    return input.refine(value => (
      (session.every(key => !!value[key]) && proof.every(key => value[key] === undefined)) ||
      (proof.every(key => !!value[key]) && session.every(key => value[key] === undefined))
    ), 'Provide the owning session or a fresh wallet signature and nonce.').meta({
      oneOf: [
        { required: session, not: { anyOf: proof.map(key => ({ required: [key] })) } },
        { required: proof, not: { anyOf: session.map(key => ({ required: [key] })) } },
      ],
    });
  }
  if (name === 'reconcile_perp_order') {
    return input.refine(value => !!value.orderId || !!value.intentHash, 'Provide orderId or intentHash.')
      .meta({ anyOf: [{ required: ['orderId'] }, { required: ['intentHash'] }] });
  }
  return input;
}
