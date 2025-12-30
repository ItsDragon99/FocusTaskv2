const fs = require('fs/promises');
const { tryCatchRawUtil } = require("../utils/tryCatchUtils")

exports.saveImageHelper = async (req, base64String, uuid, imageEntity = "user") => {
    await exports.deleteImageHelper(`./public/imgs/${imageEntity}-${uuid}.jpg`);
    const base64Data = base64String.replace(/^data:image\/\w+;base64,/, '');
    const buffer = Buffer.from(base64Data, 'base64');
    const pathResponse = `${req.protocol}://${req.get('host')}/public/imgs/${imageEntity}-${uuid}.jpg`;
    const pathImage = `./public/imgs/${imageEntity}-${uuid}.jpg`;

    const [error, data] = await tryCatchRawUtil(async () => {
        await fs.mkdir('./public/imgs', { recursive: true });
        await fs.writeFile(pathImage, buffer);
        return pathResponse;
    });

    if (error) {
        console.error('Error saving image:', error);
        throw error;
    }

    return data;
};

exports.deleteImageHelper = async (path) => {
    const [notExists] = await tryCatchRawUtil(async () => {
        await fs.access(path, constants.F_OK);
    });
    if (notExists) return;

    const [error, _] = await tryCatchRawUtil(async () => {
        await fs.unlink(path);
        console.log('Image deleted successfully');
    });
    if (error) {
        console.error('Error deleting image:', error);
        throw error;
    }
};

