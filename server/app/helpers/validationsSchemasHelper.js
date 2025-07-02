const validationModelHelper = async function (Model, value) {
    if (!value) return true;
    const doc = await Model.findOne({ _id: value });
    return !!doc;
};

module.exports = {
    validationModelHelper
};
