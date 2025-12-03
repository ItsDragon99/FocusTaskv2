const { translate } = require('../i18n/messages');

// Clients send Accept-Language; without it the API answers in English.
exports.errorMiddleware = (err, req, res, next) => {
    const lang = req.acceptsLanguages('en', 'es') || 'en';
    res.set('Content-Language', lang);
    res.status(err.status || 500).json({
        error: {
            type: err.type || 'INTERNAL_ERROR',
            message: translate(err.message, lang),
            meta: err.meta || null
        }
    });
}
