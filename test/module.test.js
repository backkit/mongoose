const assert = require('node:assert/strict');
const test = require('node:test');

test('test entrypoint stays offline and supports ready subscriptions', async () => {
  process.env.ENTRYPOINT = 'test';
  const service = new (require('..'))({config: {get: () => ({url: 'mongodb://127.0.0.1:27017/test'})}, logger: console});
  assert.equal(service.connection.readyState, 0);
  let called = false;
  service.onReady(() => { called = true; });
  service.connection.emit('open');
  assert.equal(called, true);
  await service.stop();
});
