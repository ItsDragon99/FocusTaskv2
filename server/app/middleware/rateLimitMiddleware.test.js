const test = require('node:test');
const assert = require('node:assert');
const { EventEmitter } = require('node:events');
const { limitFailures } = require('./rateLimitMiddleware');

const attempt = (limiter, statusCode) => {
    const res = Object.assign(new EventEmitter(), { statusCode, set() {} });
    let error;
    limiter({ ip: '10.0.0.1' }, res, (err) => { error = err; });
    if (!error) res.emit('finish');
    return error?.status ?? statusCode;
};

test('successful requests never count', () => {
    const limiter = limitFailures({ max: 2, windowMs: 60000 });
    for (let i = 0; i < 5; i++) assert.equal(attempt(limiter, 200), 200);
});

test('blocks after too many failures, even a correct attempt', () => {
    const limiter = limitFailures({ max: 2, windowMs: 60000 });
    assert.equal(attempt(limiter, 401), 401);
    assert.equal(attempt(limiter, 401), 401);
    assert.equal(attempt(limiter, 200), 429);
});

test('the window expires', () => {
    const limiter = limitFailures({ max: 1, windowMs: -1 });
    assert.equal(attempt(limiter, 401), 401);
    assert.equal(attempt(limiter, 401), 401);
});
