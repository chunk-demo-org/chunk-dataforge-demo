const { validateDate } = require('../../src/validators/date');

describe('Date Validator - Timing Sensitive', () => {
  test('validates a fixed date string correctly', () => {
    // Use a fixed date string instead of the current date to avoid day-boundary flakiness
    const dateStr = '2024-06-15';

    const result = validateDate(dateStr);

    expect(result.valid).toBe(true);
    expect(result.value).toBe('2024-06-15');
    expect(result.parsed.getDate()).toBe(15);
  });

  test('processes dates within timeout', async () => {
    const dates = ['2024-01-15', '2024-06-20', '2024-12-31'];
    const startTime = Date.now();

    for (const date of dates) {
      validateDate(date);
      // Fixed small delay to keep test deterministic
      await new Promise(r => setTimeout(r, 10));
    }

    const elapsed = Date.now() - startTime;
    // 3 dates × 10ms each = ~30ms; threshold of 500ms is generous
    expect(elapsed).toBeLessThan(500);
  });
});
