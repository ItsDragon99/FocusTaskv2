import { test } from 'node:test';
import assert from 'node:assert/strict';
import { activityText } from './activityText.js';
import { t } from './testT.js';

test('describes moves with the column names', () => {
    assert.equal(
        activityText({ action: 'task.moved', title: 'Ship it', from: 'pending', to: 'completed' }, t),
        'movió "Ship it" de Pendientes a Completadas'
    );
});

test('falls back when the removed member is gone', () => {
    assert.equal(activityText({ action: 'member.removed' }, t), 'quitó a un miembro del proyecto');
});

test('keeps unknown actions readable', () => {
    assert.equal(activityText({ action: 'task.archived' }, t), 'task.archived');
});
