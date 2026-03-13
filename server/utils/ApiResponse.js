class ApiResponse {
  constructor(status = 200, message = "success", success = true, data = null) {
    this.status = status;
    this.message = message;
    this.success = success;
    this.data = data;
  }
}

module.exports = ApiResponse;
