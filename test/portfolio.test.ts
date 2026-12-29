import assert from 'node:assert/strict';
import { test } from 'node:test';

import { getProjectCarouselScrollState } from '../src/components/home/projectCarouselScrollState';
import {
  OperationTimeoutError,
  withTimeout,
} from '../src/lib/withTimeout';

test('carousel disables previous at the start and enables next when content overflows', () => {
  assert.deepEqual(getProjectCarouselScrollState(0, 1000, 1400), {
    canScrollLeft: false,
    canScrollRight: true,
  });
});

test('carousel enables both directions while between the start and end', () => {
  assert.deepEqual(getProjectCarouselScrollState(200, 1000, 1400), {
    canScrollLeft: true,
    canScrollRight: true,
  });
});

test('carousel disables both directions when content fits', () => {
  assert.deepEqual(getProjectCarouselScrollState(0, 1000, 1000), {
    canScrollLeft: false,
    canScrollRight: false,
  });
});

test('carousel disables next at the end of the scroll range', () => {
  assert.deepEqual(getProjectCarouselScrollState(400, 1000, 1400), {
    canScrollLeft: true,
    canScrollRight: false,
  });
});

test('withTimeout returns a completed operation result', async () => {
  assert.equal(await withTimeout(Promise.resolve('sent'), 100), 'sent');
});

test('withTimeout rejects when the operation does not settle in time', async () => {
  const pending = new Promise<never>(() => {});
  await assert.rejects(withTimeout(pending, 10), OperationTimeoutError);
});

test('withTimeout propagates operation failures', async () => {
  const failure = new Error('database unavailable');
  await assert.rejects(withTimeout(Promise.reject(failure), 100), failure);
});

test('withTimeout rejects invalid timeout values', async () => {
  await assert.rejects(
    withTimeout(Promise.resolve('sent'), 0),
    RangeError
  );
});
