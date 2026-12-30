import type { RequestHandler } from 'express';
import Joi from 'joi';

type RequestPart = 'body' | 'params' | 'query';
type RequestSchemas = Partial<Record<RequestPart, Joi.Schema>>;

const validateRequest = (schemas: RequestSchemas): RequestHandler => (req, res, next) => {
    for (const [part, schema] of Object.entries(schemas) as [RequestPart, Joi.Schema][]) {
        const { error } = schema.validate(req[part], { abortEarly: false });

        if (error) {
            return next(error);
        }
    }

    next();
};

export default validateRequest;
