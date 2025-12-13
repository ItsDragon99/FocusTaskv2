const test = require('node:test');
const assert = require('node:assert');
const crypto = require('node:crypto');
const { hashPassword, verifyPassword } = require('./passwordHelper');

test('hashes with a fresh salt and verifies', async () => {
    const a = await hashPassword('Demo12345');
    const b = await hashPassword('Demo12345');
    assert.notEqual(a, b);
    assert.equal((await verifyPassword('Demo12345', a)).valid, true);
    assert.equal((await verifyPassword('Demo12346', a)).valid, false);
});

test('the stored hash is not a valid password', async () => {
    const stored = await hashPassword('Demo12345');
    assert.equal((await verifyPassword(stored, stored)).valid, false);
});

test('accepts legacy SHA3 hashes only with the real password', async () => {
    const legacy = crypto.createHash('sha3-512').update('Demo12345').digest('hex');
    assert.deepEqual(await verifyPassword('Demo12345', legacy), { valid: true, legacy: true });
    assert.equal((await verifyPassword(legacy, legacy)).valid, false);
});

test('rejects accounts without a password', async () => {
    assert.equal((await verifyPassword('anything1', undefined)).valid, false);
});
