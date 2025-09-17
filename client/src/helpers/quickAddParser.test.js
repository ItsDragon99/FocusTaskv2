import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseQuickAdd } from './quickAddParser.js';

const now = new Date('2025-09-08T10:00:00');
const members = [{ _id: '1', name: 'Ana Torres', nickname: 'anat', email: 'ana@mail.com' }];

test('extracts priority, assignee and spanish date', () => {
    const result = parseQuickAdd('Revisar PR mañana a las 5pm !alta @anat', members, now);
    assert.equal(result.title, 'Revisar PR');
    assert.equal(result.priority, 'high');
    assert.equal(result.user._id, '1');
    assert.equal(result.due_date.getDate(), 9);
    assert.equal(result.due_date.getHours(), 17);
});

test('prefers the longest date match across languages', () => {
    const result = parseQuickAdd('Deploy on friday 3pm', members, now);
    assert.equal(result.title, 'Deploy');
    assert.equal(result.due_date.getDate(), 12);
    assert.equal(result.due_date.getHours(), 15);
});

test('leaves unknown tokens in the title', () => {
    const result = parseQuickAdd('Email @nobody about !urgent stuff', members, now);
    assert.equal(result.title, 'Email @nobody about !urgent stuff');
    assert.equal(result.priority, null);
    assert.equal(result.user, null);
    assert.equal(result.due_date, null);
});
