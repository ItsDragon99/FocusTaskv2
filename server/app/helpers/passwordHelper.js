const { SHA3 } = require('sha3');
const { tryCatchRawUtil } = require('../utils/tryCatchUtils');
const { SHA3_REGEX } = require("../utils/regexUtils");
const { ErrorResponse } = require('../responses/ErrorResponse')
exports.hashPassword = async (password) => {
    const [error, data] = await tryCatchRawUtil(
        async () => {
            if (exports.isHashed(password)) return password;
            const hash = new SHA3(512);
            return hash.update(password).digest('hex');
        }
    )
    if (error)
        throw error;
    else
        return data;
};
exports.comparePassword = async (password, hash) => {
    const [error, data] = await tryCatchRawUtil(
        async () => {
            const COMPARE_HASH = await exports.hashPassword(password);
            if (COMPARE_HASH !== hash)
                throw new ErrorResponse("The password does not match with the database", 401, "PASSWORD_MISMATCH");
            return true;
        }
    );
    if (error) throw error;
    return data;
};

exports.isHashed = (password) => {
    return SHA3_REGEX.test(password);
};
