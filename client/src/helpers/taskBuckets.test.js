import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bucketOf, groupTasks } from './taskBuckets.js';

const now = new Date('2025-09-24T15:00:00');
const task = (due_date, status = 'pending') => ({ due_date, status });

test('puts each task in its due bucket', () => {
    assert.equal(bucketOf(task('2025-09-23T23:00:00'), now), 'overdue');
    assert.equal(bucketOf(task('2025-09-24T09:00:00'), now), 'today');
    assert.equal(bucketOf(task('2025-10-01T12:00:00'), now), 'week');
    assert.equal(bucketOf(task('2025-10-02T12:00:00'), now), 'later');
    assert.equal(bucketOf(task('2025-09-01T12:00:00', 'completed'), now), 'completed');
});

test('keeps the bucket order', () => {
    const groups = groupTasks([task('2025-12-01'), task('2025-09-20')], now);
    assert.deepEqual(groups.map(g => g.tasks.length), [1, 0, 0, 1, 0]);
});
