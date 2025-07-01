const fs = require('fs');
const { tryCatchRawUtil } = require("../utils/tryCatchUtils")
// exports.saveImageHelper = async (req, base64String, uuid) => {
//     await this.deleteImage(`./public/imgs/user-${uuid}.jpg`);
//     let base64Data = base64String.replace(/^data:image\/\w+;base64,/, '');
//     let buffer = Buffer.from(base64Data, 'base64');
//     let pathResponse = `${req.protocol}://${req.get('host')}/public/imgs/user-${uuid}.jpg`;
//     const pathImage = `./public/imgs/user-${uuid}.jpg`;
//     return new Promise((resolve, reject) => {
//         fs.writeFile(pathImage, buffer, (err) => {
//             if (err) {
//                 console.error(err);
//                 reject('Error to save the image');
//             } else {
//                 resolve(pathResponse);
//             }
//         });
//     });
// };


exports.saveImageHelper = async (req, base64String, uuid) => {
    await this.deleteImage(`./public/imgs/user-${uuid}.jpg`);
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


// exports.deleteImageHelper = async (path) => {
//     fs.unlink(path, (err) => {
//         if (err) {
//             console.error(err);
//         } else {
//             console.log('Image deleted successfully');
//         }
//     });
// }

exports.deleteImageHelper = async (path) => {
    const [error, _] = await tryCatchRawUtil(async () => {
        await fs.unlink(path);
        console.log('Image deleted successfully');
    });

    if (error) {
        console.error('Error deleting image:', error);
        throw error;
    }
};