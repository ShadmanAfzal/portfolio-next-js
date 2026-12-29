export class OperationTimeoutError extends Error {
  constructor(timeoutMs: number) {
    super(`Operation did not finish within ${timeoutMs} ms`);
    this.name = 'OperationTimeoutError';
  }
}

export function withTimeout<T>(
  operation: Promise<T>,
  timeoutMs: number
): Promise<T> {
  if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) {
    return Promise.reject(new RangeError('timeoutMs must be a positive number'));
  }

  return new Promise<T>((resolve, reject) => {
    const timeoutId = setTimeout(
      () => reject(new OperationTimeoutError(timeoutMs)),
      timeoutMs
    );

    operation.then(
      (value) => {
        clearTimeout(timeoutId);
        resolve(value);
      },
      (error: unknown) => {
        clearTimeout(timeoutId);
        reject(error);
      }
    );
  });
}
