/** A broken upstream connection can hide a successful signed dispatch. Preserve
 * server evidence, and echo only the public recovery handles, never signatures. */
export function tradingFailure(
  name: string,
  args: Record<string, unknown>,
  status: number,
  body: Record<string, unknown>,
) {
  if (name !== 'execute_perp_order' && name !== 'cancel_perp_order') return body;
  const uncertain = body.state === 'unknown' || body.state === 'ambiguous' ||
    (body.state === undefined && (status >= 500 || status === 0 || status === 408));
  if (!uncertain) return body;
  const cancel = name === 'cancel_perp_order';
  return {
    ...body, ok: false, state: body.state ?? 'unknown', retryable: false,
    retry_same_request: false, instruction: 'STOP_RETRYING',
    intentHash: body.intentHash ?? args.intentHash,
    next_action: body.next_action ?? {
      method: 'POST', endpoint: '/api/v1/agent/futures/reconcile-order',
      ...(cancel ? { orderIds: args.orderIds } : {}),
      guidance: cancel
        ? 'Hold and reconcile each original orderId separately. Never repeat the cancellation.'
        : 'Hold and reconcile by intentHash using the original signer, owner and coin. Never replace an unresolved order.',
    },
  };
}
