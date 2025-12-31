import { test } from 'node:test';
import assert from 'node:assert/strict';
import { notificationText } from './notificationText.js';
import { t } from './testT.js';

test('names the actor or falls back to someone', () => {
    assert.equal(notificationText({ type: 'assigned', actor: { name: 'Ana' }, title: 'Ship it' }, t), 'Ana te asignó "Ship it"');
    assert.equal(notificationText({ type: 'comment', title: 'Ship it' }, t), 'Alguien comentó en "Ship it"');
    assert.equal(notificationText({ type: 'unknown', title: 'Raw' }, t), 'Raw');
});
