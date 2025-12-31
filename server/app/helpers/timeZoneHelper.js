// Days are grouped in the user's time zone; anything Intl does not know falls back to UTC
exports.timeZoneOf = (req) => {
    try {
        return new Intl.DateTimeFormat('en', { timeZone: req.query.tz }).resolvedOptions().timeZone;
    } catch {
        return 'UTC';
    }
};
