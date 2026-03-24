const { processBatch } = require('../../src/processors/batch');

describe('Batch Processor - Race Conditions', () => {
  test('processes items in expected order', async () => {
    const results = [];
    const items = [1, 2, 3, 4, 5];

    const transform = async (item) => {
      // processBatch is sequential: each item awaited before next starts
      await new Promise(r => setTimeout(r, Math.random() * 30));
      results.push(item);
      return item * 2;
    };

    await processBatch(items, transform);

    // Order is guaranteed because processBatch awaits each item sequentially
    expect(results).toEqual([1, 2, 3, 4, 5]);
  });

  test('completes within time limit', async () => {
    const items = Array.from({ length: 10 }, (_, i) => i);

    const transform = async (item) => {
      // Fixed small delay to keep test fast and deterministic
      await new Promise(r => setTimeout(r, 5));
      return item;
    };

    const start = Date.now();
    await processBatch(items, transform);
    const duration = Date.now() - start;

    // 10 items × 5ms each = ~50ms; threshold of 500ms is generous
    expect(duration).toBeLessThan(500);
  });

  test('handles sequential state modifications', async () => {
    const sharedState = { count: 0 };
    const items = [1, 2, 3, 4, 5];

    const transform = async (item) => {
      const current = sharedState.count;
      await new Promise(r => setTimeout(r, 5));
      // No race condition: processBatch is sequential, so reads and writes are ordered
      sharedState.count = current + 1;
      return item;
    };

    await processBatch(items, transform);

    // Sequential execution guarantees count equals items.length
    expect(sharedState.count).toBe(5);
  });
});
