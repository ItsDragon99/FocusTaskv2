import { test } from 'node:test';
import assert from 'node:assert/strict';
import { radarMarks, radarDays } from './radar.js';

const now = new Date('2025-11-15T12:00:00');
const task = (due_date, extra = {}) => ({ due_date, status: 'pending', ...extra });

test('counts overdue and places due dates and reminders on the scale', () => {
    const { marks, overdue } = radarMarks([
        task('2025-11-14T12:00:00'),
        task('2025-11-18T12:00:00', { remindAt: '2025-11-16T00:00:00' }),
        task('2025-11-30T12:00:00'),
        task('2025-11-16T12:00:00', { status: 'completed' }),
    ], now);
    assert.equal(overdue, 1);
    assert.deepEqual(marks.map(m => [m.kind, Math.round(m.at)]), [['reminder', 7], ['due', 43]]);
});

test('stacks marks that are too close', () => {
    const { marks } = radarMarks([task('2025-11-16T12:00:00'), task('2025-11-16T12:30:00')], now);
    assert.deepEqual(marks.map(m => m.row), [0, 1]);
});

test('draws one tick per midnight inside the window', () => {
    assert.equal(radarDays(now).length, 7);
});
