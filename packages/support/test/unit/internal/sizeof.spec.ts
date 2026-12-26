import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {sizeOf} from '../../../lib/internal/sizeof.js';

describe('internal/sizeof', function () {
  it('should count an object shared by array entries once', function () {
    const item = {x: 1};
    assert.strictEqual(sizeOf([item, item]), 10);
    assert.strictEqual(sizeOf([item, {x: 1}]), 20);
  });

  it('should size a shared buffer once and ignore null entries', function () {
    const chunk = Buffer.from([1, 2, 3]);
    assert.strictEqual(sizeOf([null, chunk, chunk]), 3);
  });

  it('should include each property name independently of insertion order', function () {
    const item = {x: 1};
    assert.strictEqual(sizeOf({a: item, longer: item}), 24);
    assert.strictEqual(sizeOf({longer: item, a: item}), 24);
  });

  it('should count a shared value once across properties and array entries', function () {
    const item = {x: 1};
    assert.strictEqual(sizeOf({a: item, b: [item]}), 14);
    assert.strictEqual(sizeOf({b: [item], a: item}), 14);
  });
});
