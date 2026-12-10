const test = require('node:test');
const assert = require('node:assert/strict');

const { fibonacci, fibonacciSequence, fibonacciRecursive } = require('../fibonacci');

test('fibonacci 返回正确的值', () => {
  const expected = [0n, 1n, 1n, 2n, 3n, 5n, 8n, 13n, 21n, 34n];
  expected.forEach((value, n) => {
    assert.equal(fibonacci(n), value);
  });
});

test('fibonacciSequence 返回前 count 项', () => {
  assert.deepEqual(fibonacciSequence(10), [0n, 1n, 1n, 2n, 3n, 5n, 8n, 13n, 21n, 34n]);
  assert.deepEqual(fibonacciSequence(0), []);
  assert.deepEqual(fibonacciSequence(1), [0n]);
});

test('递归实现与迭代实现结果一致', () => {
  for (let n = 0; n <= 50; n += 1) {
    assert.equal(fibonacciRecursive(n), fibonacci(n));
  }
});

test('大数不溢出（F(100) 为 BigInt）', () => {
  assert.equal(fibonacci(100), 354224848179261915075n);
});

test('非法输入抛出 TypeError', () => {
  for (const bad of [-1, 1.5, NaN, Infinity, '3']) {
    assert.throws(() => fibonacci(bad), TypeError);
    assert.throws(() => fibonacciSequence(bad), TypeError);
  }
});
