/**
 * Processes an array of items through a transform function with error handling and progress tracking.
 *
 * This function iterates through all items, applying the transform function to each one.
 * Failed transformations are caught and reported without stopping the entire batch.
 * Progress callbacks are triggered at batch size intervals.
 *
 * Features:
 * - Handles both sync and async transform functions
 * - Continues processing even when individual items fail
 * - Provides progress callbacks for tracking
 * - Returns detailed results including successes, failures, and statistics
 *
 * @param {Array} items - Array of items to process
 * @param {Function} transform - Transform function to apply to each item
 *                                Can be sync or async (returns Promise)
 * @param {Object} [options={}] - Processing options
 * @param {number} [options.batchSize=10] - Number of items to process before triggering progress callback
 * @param {Function} [options.onProgress] - Callback function called periodically with progress info
 *                                          Receives object: { processed, total, percentage }
 * @returns {Promise<Object>} Processing result object
 * @returns {Array} return.successful - Array of successfully transformed items
 * @returns {Array} return.failed - Array of failed items with error details
 *                                  Each entry: { item, error, index }
 * @returns {Object} return.stats - Processing statistics
 * @returns {number} return.stats.total - Total number of items processed
 * @returns {number} return.stats.succeeded - Number of successful transformations
 * @returns {number} return.stats.failed - Number of failed transformations
 *
 * @throws {Error} If items is not provided
 * @throws {Error} If items is not an array
 *
 * @example
 * // Basic usage with sync transform
 * const result = await processBatch(
 *   [1, 2, 3, 4, 5],
 *   (num) => num * 2
 * );
 * // Returns: {
 * //   successful: [2, 4, 6, 8, 10],
 * //   failed: [],
 * //   stats: { total: 5, succeeded: 5, failed: 0 }
 * // }
 *
 * @example
 * // With async transform and error handling
 * const result = await processBatch(
 *   ['user1', 'user2', 'invalid'],
 *   async (userId) => await fetchUser(userId)
 * );
 * // Returns: {
 * //   successful: [userObj1, userObj2],
 * //   failed: [{ item: 'invalid', error: 'User not found', index: 2 }],
 * //   stats: { total: 3, succeeded: 2, failed: 1 }
 * // }
 *
 * @example
 * // With progress tracking
 * const result = await processBatch(
 *   items,
 *   transform,
 *   {
 *     batchSize: 5,
 *     onProgress: (progress) => {
 *       console.log(`${progress.percentage}% complete`);
 *     }
 *   }
 * );
 */
async function processBatch(items, transform, options = {}) {
  if (!items) {
    throw new Error('Items array is required');
  }

  if (!Array.isArray(items)) {
    throw new Error('Items must be an array');
  }

  const batchSize = options.batchSize || 10;
  const onProgress = options.onProgress || null;

  const successful = [];
  const failed = [];
  let processed = 0;

  for (let i = 0; i < items.length; i++) {
    const item = items[i];

    try {
      let result;
      if (transform.constructor.name === 'AsyncFunction') {
        result = await transform(item);
      } else {
        result = transform(item);
        if (result instanceof Promise) {
          result = await result;
        }
      }
      successful.push(result);
    } catch (error) {
      failed.push({
        item: item,
        error: error.message,
        index: i
      });
    }

    processed++;

    if (onProgress) {
      if (processed % batchSize === 0 || processed === items.length) {
        onProgress({
          processed: processed,
          total: items.length,
          percentage: Math.round((processed / items.length) * 100)
        });
      }
    }
  }

  return {
    successful: successful,
    failed: failed,
    stats: {
      total: items.length,
      succeeded: successful.length,
      failed: failed.length
    }
  };
}

module.exports = { processBatch };
