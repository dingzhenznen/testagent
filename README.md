# testagent

用 JavaScript 实现斐波那契数列（对应 issue #1）。

## 使用

```js
const { fibonacci, fibonacciSequence, fibonacciRecursive } = require('./fibonacci');

fibonacci(10);            // 55n（第 10 项，BigInt）
fibonacciSequence(10);    // [0n, 1n, 1n, 2n, 3n, 5n, 8n, 13n, 21n, 34n]
fibonacciRecursive(10);   // 55n（递归 + 记忆化实现）
```

命令行输出前 N 项（默认 10）：

```bash
node fibonacci.js 10
```

## 测试

```bash
node --test
```
