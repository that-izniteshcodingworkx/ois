

class ApiError extends Error {
  statusCode: number;
  success: boolean;
  isOperational: boolean;

  constructor(statusCode: number, message: string) {
    super(message);

    this.statusCode = statusCode;
    this.success = false;
    this.isOperational = true;

  }
}

export default ApiError;
