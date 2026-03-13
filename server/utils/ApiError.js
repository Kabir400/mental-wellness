class ApiError extends Error {
  constructor(status, message, success = false, data = null) {
    super(message);
    this.status = status;
    this.success = success;
    this.data = data;
  }
}

module.exports = ApiError;
