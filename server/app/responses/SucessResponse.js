class SuccessResponse {
    constructor(data = {}, message = 'Successful API call',
        status = 200, meta = null) {
        this.status = status;
        this.message = message;
        this.data = data;
        this.meta = meta;
    }
}
module.exports = { SuccessResponse };
