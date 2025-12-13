const { ErrorResponse } = require('../responses/ErrorResponse');

// Only failed requests count, so people who log in normally never hit the limit.
// ponytail: counters live in this process, move them to Redis if the API ever runs on more than one instance
exports.limitFailures = ({ max, windowMs }) => {
    const failures = new Map();
    return (req, res, next) => {
        const now = Date.now();
        const entry = failures.get(req.ip);
        if (entry && entry.reset > now && entry.count >= max) {
            res.set('Retry-After', Math.ceil((entry.reset - now) / 1000));
            return next(new ErrorResponse('Too many attempts, try again in a few minutes', 429, 'TOO_MANY_REQUESTS'));
        }
        res.on('finish', () => {
            if (res.statusCode < 400 || res.statusCode === 429) return;
            const current = failures.get(req.ip);
            if (current && current.reset > Date.now()) current.count++;
            else failures.set(req.ip, { count: 1, reset: Date.now() + windowMs });
        });
        next();
    };
};
