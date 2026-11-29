#!/usr/bin/env node
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { MCP_TOOL_CAPABILITIES } from '../dist/tool-capabilities.generated.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const serverPath = path.resolve(here, '..', 'dist', 'index.js');
// Exercise the actual stdio -> API forwarding path without credentials, payments,
// wallet access, or network calls to FarmDash production.
const received = [];
const mockApi = createServer(async (req, res) => {
  let body = '';
  for await (const chunk of req) body += chunk;
  received.push({ method: req.method, url: req.url, body: body ? JSON.parse(body) : undefined });
  res.setHeader('content-type', 'application/json');
  res.end(JSON.stringify({ ok: true }));
});
await new Promise((resolve, reject) => {
  mockApi.once('error', reject);
  mockApi.listen(0, '127.0.0.1', resolve);
});

const transport = new StdioClientTransport({
  command: process.execPath,
  args: [serverPath],
  env: {
    ...process.env,
    FARMDASH_BASE_URL: `http://127.0.0.1:${mockApi.address().port}/api`,
    FARMDASH_API_KEY: '',
    FARMDASH_SCOUT_GRANT: '',
    FARMDASH_MCP_PROFILE: 'full',
  },
  stderr: 'pipe',
});
const client = new Client({ name: 'farmdash-public-introspection-smoke', version: '1.0.0' });

try {
  await client.connect(transport);
  const listed = await client.listTools();
  const names = listed.tools.map((tool) => tool.name);
  const expectedNames = Object.keys(MCP_TOOL_CAPABILITIES);
  const listedSet = new Set(names);
  const expectedSet = new Set(expectedNames);

  if (listedSet.size !== names.length) {
    throw new Error(`tools/list contains duplicate names: ${names.length} rows, ${listedSet.size} unique`);
  }

  const missing = expectedNames.filter((name) => !listedSet.has(name));
  const unexpected = names.filter((name) => !expectedSet.has(name));
  if (missing.length || unexpected.length) {
    throw new Error(`MCP runtime/capability drift: missing=[${missing.join(', ')}] unexpected=[${unexpected.join(', ')}]`);
  }

  for (const tool of listed.tools) {
    if (!tool.inputSchema || tool.inputSchema.type !== 'object') {
      throw new Error(`${tool.name} has no object inputSchema`);
    }
  }

  // These optional fields were absent from the previous public distribution.
  // Keep them covered at discovery AND after SDK validation/serialization.
  const schemas = new Map(listed.tools.map(({ name, inputSchema }) => [name, inputSchema]));
  const missingFields = [];
  function optionalFields(label, schema, fields) {
    for (const [name, type] of Object.entries(fields)) {
      const field = schema?.properties?.[name];
      if (field?.type !== type || schema?.required?.includes(name)) {
        missingFields.push(`${label}.${name} (expected optional ${type})`);
      }
    }
  }
  optionalFields('get_trail_heat', schemas.get('get_trail_heat'), { sort: 'string' });
  optionalFields('compare_yields', schemas.get('compare_yields'), {
    sources: 'array', excludeEmissionDependent: 'boolean', includeTier2: 'boolean', depositUsd: 'number',
  });
  optionalFields('recommend_delta_hedge.spotExposure[]',
    schemas.get('recommend_delta_hedge')?.properties?.spotExposure?.items,
    { existingShortNotionalUsd: 'number', spotFarmingApyPct: 'number' });
  optionalFields('analyze_protocol_risk', schemas.get('analyze_protocol_risk'), {
    capitalUsd: 'number', horizonDays: 'integer', observedApy: 'number', baseApy: 'number',
    rewardApy: 'number', stayPutApy: 'number', costs: 'object',
  });
  assert.deepEqual(missingFields, [], `MCP schema regressions: ${missingFields.join(', ')}`);
  assert.deepEqual(schemas.get('get_trail_heat').properties.sort.enum, ['canonical', 'dual']);
  assert.deepEqual(schemas.get('compare_yields').properties.sources.items.enum,
    ['defillama_yields', 'merkl', 'pendle', 'hyperliquid_funding']);
  assert.equal(schemas.get('analyze_protocol_risk').properties.costs.additionalProperties.type, 'number');

  const yields = { sources: ['defillama_yields', 'merkl', 'pendle', 'hyperliquid_funding'],
    excludeEmissionDependent: false, includeTier2: true, depositUsd: 10000 };
  const hedge = { spotExposure: [{ asset: 'ETH', notionalUsd: 1000, existingShortNotionalUsd: 0, spotFarmingApyPct: 6 }] };
  const risk = { protocolId: 'etherfi', capitalUsd: 10000, horizonDays: 30, observedApy: 6,
    baseApy: 4, rewardApy: 2, stayPutApy: 0, costs: { gas: 1, slippage: 0 } };
  const regressionCases = [
    ['get_trail_heat', { sort: 'dual' }, { method: 'GET', url: '/api/v1/trail-heat?sort=dual', body: undefined }],
    ['compare_yields', yields, { method: 'POST', url: '/api/v1/agent/supply', body: { action: 'compare_yields', ...yields } }],
    ['recommend_delta_hedge', hedge, { method: 'POST', url: '/api/v1/agent/hedge', body: { action: 'recommend_delta_hedge', ...hedge } }],
    ['analyze_protocol_risk', risk, { method: 'POST', url: '/api/v1/agent/protocol-risk', body: { ...risk, includeHistorical: true } }],
    ['analyze_protocol_risk', { protocolId: 'etherfi', includeHistorical: false },
      { method: 'POST', url: '/api/v1/agent/protocol-risk', body: { protocolId: 'etherfi', includeHistorical: false } }],
  ];
  for (const [name, args] of regressionCases) {
    const result = await client.callTool({ name, arguments: args });
    assert.notEqual(result.isError, true, `${name} failed the stdio forwarding smoke test`);
    assert.deepEqual(JSON.parse(result.content[0].text), { ok: true }, `${name} mock response`);
  }
  assert.deepEqual(received, regressionCases.map(([, , request]) => request));

  console.log(JSON.stringify({
    ok: true,
    tool_count: names.length,
    capability_count: expectedNames.length,
    schema_regression_tools: 4,
    forwarding_regression_cases: regressionCases.length,
    server: serverPath,
  }, null, 2));
} finally {
  try {
    await client.close();
  } finally {
    await new Promise((resolve, reject) => mockApi.close((err) => err ? reject(err) : resolve()));
  }
}
