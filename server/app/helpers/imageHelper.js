const fs = require('fs');

exports.saveImageHelper = async (req, base64String, uuid) => {
    await this.deleteImage(`./public/imgs/user-${uuid}.jpg`);
    let base64Data = base64String.replace(/^data:image\/\w+;base64,/, '');
    let buffer = Buffer.from(base64Data, 'base64');
    let pathResponse = `${req.protocol}://${req.get('host')}/public/imgs/user-${uuid}.jpg`;
    const pathImage = `./public/imgs/user-${uuid}.jpg`;
    return new Promise((resolve, reject) => {
        fs.writeFile(pathImage, buffer, (err) => {
            if (err) {
                console.error(err);
                reject('Error to save the image');
            } else {
                resolve(pathResponse);
            }
        });
    });
};

exports.deleteImageHelper = async (path) => {
    fs.unlink(path, (err) => {
        if (err) {
            console.error(err);
        } else {
            console.log('Image deleted successfully');
        }
    });
}