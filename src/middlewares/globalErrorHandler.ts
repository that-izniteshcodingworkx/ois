import { type Request, type Response, type NextFunction } from 'express';
import ApiError from '../utils/apiError.js';
import Joi from 'joi';

const globalErrorHandler = (
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) => {

    if (err instanceof Joi.ValidationError) {
        return res.status(400).json({
            statusCode: 400,
            success: false,
            errorType: 'Schema validation failed',
            message:err.details[0]?.message,
            errors: err.details.map(({ message, path }) => ({
                field: path.join('.'),
                message
            }))
        });
    }

    // if (
    //     err instanceof SyntaxError &&
    //     'status' in err &&
    //     err.status === 400 &&
    //     'type' in err &&
    //     err.type === 'entity.parse.failed'
    // ) {
    //     return res.status(400).json({
    //         statusCode: 400,
    //         success: false,
    //         message: 'Invalid JSON request body'
    //     });
    // }

    if (err instanceof ApiError) {
        return res.status(err.statusCode).json({
            statusCode:err.statusCode,
            success: false,
            message: err.message
        });
    }

    return res.status(500).json({
        statusCode:500,
        success: false,
        message: 'Internal Server Error'
    });
};

export default globalErrorHandler;