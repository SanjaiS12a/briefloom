import test from 'node:test';
import assert from 'node:assert/strict';
import { localBrief, claudeBrief } from '../src/brief.js';

test('local briefing retains source order and respects count', () => {
  const result = localBrief('Solar energy reduces costs. Solar energy powers homes. Wind varies.', 2);
  assert.deepEqual(result, ['Solar energy reduces costs.', 'Solar energy powers homes.']);
});
test('rejects empty input and invalid counts', () => {
  assert.throws(() => localBrief('  '));
  assert.throws(() => localBrief('Hello.', 0));
});
test('Claude request can be tested without a network call', async () => {
  const result = await claudeBrief('A report.', { apiKey: 'test', fetchImpl: async (url, options) => {
    assert.equal(url, 'https://api.anthropic.com/v1/messages');
    assert.equal(JSON.parse(options.body).messages[0].content, 'A report.');
    return { ok: true, json: async () => ({ content: [{ type: 'text', text: '- Brief' }] }) };
  }});
  assert.equal(result, '- Brief');
});
test('Claude requires a key and reports API errors', async () => {
  await assert.rejects(claudeBrief('Report'), /ANTHROPIC_API_KEY/);
  await assert.rejects(claudeBrief('Report', { apiKey: 'test', fetchImpl: async () => ({ ok: false, status: 429 }) }), /429/);
});
