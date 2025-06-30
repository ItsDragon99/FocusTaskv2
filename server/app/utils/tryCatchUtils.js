
const { handleError } = require('./handleErrorUtils');
exports.tryCatchUtil = async (fn) => {
    try {
        const data = await fn();
        return [null, data];
    } catch (err) {
        return [handleError(err), null];
    }
}
