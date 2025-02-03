const { SHA3 } = require('sha3');

exports.hashPassword = async (password) => {
    try {
        if (exports.isHashed(password)) return password;
        const hash = new SHA3(512);
        hash.update(password);
        return hash.digest('hex');
    } catch (error) {
        console.error(error);
    }
};
exports.comparePassword = async (password, hash) => {
    try {
        const newHash = await exports.hashPassword(password);
        return newHash === hash;
    } catch (error) {
        console.error(error);
    }
};
exports.isHashed = (password) => {
    const sha3Regex = /^[a-f0-9]{128}$/;
    return sha3Regex.test(password);
};
