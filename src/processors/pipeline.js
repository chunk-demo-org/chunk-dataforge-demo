/**
 * Creates a fluent data processing pipeline that executes transformation steps sequentially.
 *
 * The pipeline builder allows chaining multiple processing steps together. Each step
 * receives the output of the previous step as input. If any step fails, the pipeline
 * stops execution and returns detailed error information.
 *
 * Features:
 * - Fluent API for building multi-step data transformations
 * - Supports both sync and async step functions
 * - Automatic error handling with detailed failure reporting
 * - Performance tracking for each step and overall execution
 * - Step introspection to view configured steps
 *
 * @returns {Object} Pipeline builder object with methods:
 *
 * @method addStep
 * @param {string} name - Descriptive name for the step
 * @param {Function} fn - Transform function (sync or async)
 * @returns {Object} The pipeline object (for chaining)
 * @throws {Error} If name or function is missing/invalid
 *
 * @method execute
 * @param {*} input - Initial input data for the pipeline
 * @returns {Promise<Object>} Execution result object
 *
 * Success result:
 * @returns {boolean} return.success - true if all steps succeeded
 * @returns {*} return.output - Final output after all transformations
 * @returns {Array} return.steps - Array of step results with timing
 * @returns {number} return.executionTime - Total execution time in milliseconds
 *
 * Failure result:
 * @returns {boolean} return.success - false if any step failed
 * @returns {string} return.error - Error message from failed step
 * @returns {string} return.failedStep - Name of the step that failed
 * @returns {Array} return.steps - Array of step results up to and including failure
 * @returns {number} return.executionTime - Total execution time in milliseconds
 *
 * @method getSteps
 * @returns {Array<string>} Array of step names in execution order
 *
 * @example
 * // Create a simple pipeline
 * const pipeline = createPipeline()
 *   .addStep('parse', (data) => JSON.parse(data))
 *   .addStep('extract', (obj) => obj.users)
 *   .addStep('count', (users) => users.length);
 *
 * const result = await pipeline.execute('{"users": [1, 2, 3]}');
 * // Returns: {
 * //   success: true,
 * //   output: 3,
 * //   steps: [...],
 * //   executionTime: 15
 * // }
 *
 * @example
 * // Pipeline with async steps
 * const pipeline = createPipeline()
 *   .addStep('fetch', async (url) => await fetch(url))
 *   .addStep('json', async (response) => await response.json())
 *   .addStep('transform', (data) => data.items);
 *
 * const result = await pipeline.execute('https://api.example.com/data');
 *
 * @example
 * // Handling pipeline errors
 * const pipeline = createPipeline()
 *   .addStep('divide', (n) => 10 / n)
 *   .addStep('round', (n) => Math.round(n));
 *
 * const result = await pipeline.execute(0);
 * // Returns: {
 * //   success: false,
 * //   error: 'Division by zero',
 * //   failedStep: 'divide',
 * //   steps: [...],
 * //   executionTime: 5
 * // }
 *
 * @example
 * // Inspecting pipeline steps
 * const steps = pipeline.getSteps();
 * // Returns: ['fetch', 'json', 'transform']
 */
function createPipeline() {
  const steps = [];

  const pipeline = {
    addStep: function(name, fn) {
      if (!name) {
        throw new Error('Step name is required');
      }
      if (!fn) {
        throw new Error('Step function is required');
      }
      if (typeof fn !== 'function') {
        throw new Error('Step must be a function');
      }

      steps.push({ name: name, fn: fn });
      return pipeline;
    },

    execute: async function(input) {
      const startTime = Date.now();
      const stepResults = [];
      let currentValue = input;
      let success = true;
      let error = null;
      let failedStep = null;

      for (let i = 0; i < steps.length; i++) {
        const step = steps[i];
        const stepStart = Date.now();

        try {
          let result;
          // Check if function is async
          if (step.fn.constructor.name === 'AsyncFunction') {
            result = await step.fn(currentValue);
          } else {
            result = step.fn(currentValue);
            // Handle promise returns from non-async functions
            if (result !== null && result !== undefined) {
              if (result instanceof Promise) {
                result = await result;
              }
            }
          }

          const stepEnd = Date.now();
          stepResults.push({
            name: step.name,
            input: currentValue,
            output: result,
            duration: stepEnd - stepStart,
            success: true
          });

          currentValue = result;
        } catch (err) {
          const stepEnd = Date.now();
          stepResults.push({
            name: step.name,
            input: currentValue,
            error: err.message,
            duration: stepEnd - stepStart,
            success: false
          });

          success = false;
          error = err.message;
          failedStep = step.name;
          break;
        }
      }

      const endTime = Date.now();

      if (success) {
        return {
          success: true,
          output: currentValue,
          steps: stepResults,
          executionTime: endTime - startTime
        };
      } else {
        return {
          success: false,
          error: error,
          failedStep: failedStep,
          steps: stepResults,
          executionTime: endTime - startTime
        };
      }
    },

    getSteps: function() {
      return steps.map(function(s) {
        return s.name;
      });
    }
  };

  return pipeline;
}

module.exports = { createPipeline };
