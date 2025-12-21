import { test } from 'node:test';
import assert from 'node:assert/strict';
import { heatmapWeeks, currentStreak, levelOf, dayKey } from './heatmap.js';

const today = new Date(2025, 11, 17, 23, 30);

test('uses the local day even late at night', () => {
    assert.equal(dayKey(today), '2025-12-17');
});

test('builds 53 monday first weeks ending this week', () => {
    const weeks = heatmapWeeks([{ date: '2025-12-15', minutes: 30 }], today);
    assert.equal(weeks.length, 53);
    const last = weeks[52];
    assert.equal(last[0].key, '2025-12-15');
    assert.equal(last[0].level, 2);
    assert.equal(last[2].key, '2025-12-17');
    assert.equal(last[3], null);
});

test('maps minutes to levels', () => {
    assert.deepEqual([0, 5, 25, 60, 240].map(levelOf), [0, 1, 2, 3, 4]);
});

test('counts the streak from yesterday when today is still empty', () => {
    const days = ['2025-12-14', '2025-12-15', '2025-12-16'].map(date => ({ date, minutes: 25 }));
    assert.equal(currentStreak(days, today), 3);
    assert.equal(currentStreak([...days, { date: '2025-12-17', minutes: 10 }], today), 4);
    assert.equal(currentStreak([{ date: '2025-12-10', minutes: 10 }], today), 0);
});
