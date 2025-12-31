const crypto = require('node:crypto');
const { promisify } = require('node:util');

const scrypt = promisify(crypto.scrypt);
const KEY_LENGTH = 64;

// Stored as scrypt$<salt>$<key>, both hex
exports.hashPassword = async (password) => {
    const salt = crypto.randomBytes(16);
    const key = await scrypt(password, salt, KEY_LENGTH);
    return `scrypt$${salt.toString('hex')}$${key.toString('hex')}`;
};

const sameBytes = (a, b) => a.length === b.length && crypto.timingSafeEqual(a, b);

// Accounts created before scrypt kept an unsalted SHA3-512; they still log in once and get rehashed
const legacyMatches = (password, stored) =>
    /^[a-f0-9]{128}$/.test(stored) &&
    sameBytes(crypto.createHash('sha3-512').update(password).digest(), Buffer.from(stored, 'hex'));

exports.verifyPassword = async (password, stored) => {
    if (!password || !stored) return { valid: false };
    if (!stored.startsWith('scrypt$')) return { valid: legacyMatches(password, stored), legacy: true };
    const [, salt, key] = stored.split('$');
    const candidate = await scrypt(password, Buffer.from(salt, 'hex'), KEY_LENGTH);
    return { valid: sameBytes(candidate, Buffer.from(key, 'hex')) };
};
