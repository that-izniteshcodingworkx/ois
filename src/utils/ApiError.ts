import { type Response, type NextFunction } from 'express';

class ApiError extends Error {
    constructor(
        public statusCode: number,
        message: string,
        public isOperational = true
    ) {
        super(message);
        this.name = 'ApiError';
    }

    static error(
        next: NextFunction,
        message: string,
        statusCode = 500
    ): void {
        const error = new ApiError(statusCode, message);

        next(error);
    }
}

export default ApiError;