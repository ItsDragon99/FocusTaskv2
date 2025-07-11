const fs = require('fs/promises');
const { tryCatchRawUtil } = require("../utils/tryCatchUtils")

exports.saveImageHelper = async (req, base64String, uuid) => {
    await exports.deleteImageHelper(`./public/imgs/user-${uuid}.jpg`);
    const base64Data = base64String.replace(/^data:image\/\w+;base64,/, '');
    const buffer = Buffer.from(base64Data, 'base64');
    const pathResponse = `${req.protocol}://${req.get('host')}/public/imgs/user-${uuid}.jpg`;
    const pathImage = `./public/imgs/user-${uuid}.jpg`;

    const [error, data] = await tryCatchRawUtil(async () => {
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
    console.log('[deleteImageHelper] Revisando ruta:', path);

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

