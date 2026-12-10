/**
 * 斐波那契数列实现。
 *
 * 数列定义：F(0) = 0, F(1) = 1, F(n) = F(n - 1) + F(n - 2) (n >= 2)
 */

function assertIndex(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new TypeError(`n 必须是非负整数，收到：${n}`);
  }
}

/**
 * 返回第 n 个斐波那契数（迭代实现，时间复杂度 O(n)，空间复杂度 O(1)）。
 * 使用 BigInt 避免大数溢出，返回值类型为 BigInt。
 *
 * @param {number} n 非负整数下标
 * @returns {bigint} 第 n 个斐波那契数
 */
function fibonacci(n) {
  assertIndex(n);

  let previous = 0n;
  let current = 1n;

  for (let i = 0; i < n; i += 1) {
    [previous, current] = [current, previous + current];
  }

  return previous;
}

/**
 * 返回前 count 个斐波那契数组成的数组（即 F(0) 到 F(count - 1)）。
 *
 * @param {number} count 需要生成的个数
 * @returns {bigint[]} 斐波那契数列
 */
function fibonacciSequence(count) {
  assertIndex(count);

  const sequence = [];
  let previous = 0n;
  let current = 1n;

  for (let i = 0; i < count; i += 1) {
    sequence.push(previous);
    [previous, current] = [current, previous + current];
  }

  return sequence;
}

/**
 * 递归 + 记忆化实现，便于对照学习。
 *
 * @param {number} n 非负整数下标
 * @param {Map<number, bigint>} cache 内部使用的缓存
 * @returns {bigint} 第 n 个斐波那契数
 */
function fibonacciRecursive(n, cache = new Map()) {
  assertIndex(n);

  if (n < 2) {
    return BigInt(n);
  }
  if (cache.has(n)) {
    return cache.get(n);
  }

  const value = fibonacciRecursive(n - 1, cache) + fibonacciRecursive(n - 2, cache);
  cache.set(n, value);
  return value;
}

module.exports = { fibonacci, fibonacciSequence, fibonacciRecursive };

if (require.main === module) {
  const count = Number(process.argv[2] ?? 10);
  if (!Number.isInteger(count) || count < 0) {
    console.error(`用法: node fibonacci.js [非负整数]`);
    process.exit(1);
  }

  console.log(fibonacciSequence(count).map(String).join(', '));
}
