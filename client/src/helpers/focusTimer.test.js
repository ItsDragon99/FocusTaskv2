import { test } from 'node:test';
import assert from 'node:assert/strict';
import { elapsedMs, pause, resume, clock } from './focusTimer.js';

test('counts only running time across pauses', () => {
    let state = { banked: 0, runningSince: 1000 };
    state = pause(state, 61000);
    assert.equal(elapsedMs(state, 500000), 60000);
    state = resume(state, 500000);
    assert.equal(elapsedMs(state, 530000), 90000);
});

test('formats the countdown', () => {
    assert.equal(clock(25 * 60 * 1000), '25:00');
    assert.equal(clock(61001), '01:02');
    assert.equal(clock(-5), '00:00');
});
