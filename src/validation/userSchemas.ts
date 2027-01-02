import Joi from 'joi';
import { GENDER_VALUES } from '../constants/user.js';

const objectId = Joi.string().hex().length(24);
const emptyObject = () => Joi.object({}).unknown(false);

const userSchemas = {
    getUsers: {
        body: emptyObject(),
        params: emptyObject(),
        query: emptyObject()
    },
    signUp: {
        body: Joi.object({
            firstName: Joi.string().trim().min(2).required(),
            lastName: Joi.string().trim().min(2).required(),
            gender: Joi.string().valid(...GENDER_VALUES).required(),
            email: Joi.string().trim().email().required(),
            password: Joi.string()
                .pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/)
                .required()
                .messages({
                    "string.pattern.base": "Password must be at least 8 characters long and include uppercase, lowercase, number, and special character",
                    "any.required": "Password is required"
                }),
            stateId: objectId.required(),
            cityId: objectId.required(),
            congregation: objectId.required(),
            zipCode: Joi.string().pattern(/^[1-9][0-9]{5}$/).required()
        }).unknown(false)
    },
    login: {
        body: Joi.object({
            email: Joi.string().trim().email().required(),
            password: Joi.string().min(8).required()
        }).unknown(false)
    },
    updateUser: {
        body: Joi.object({
            firstName: Joi.string().trim().min(1),
            lastName: Joi.string().trim().min(1),
            gender: Joi.string().valid(...GENDER_VALUES),
            email: Joi.string().trim().email(),
            stateId: objectId,
            cityId: objectId,
            congregation: Joi.string().trim().min(1),
            zipCode: Joi.string().pattern(/^[1-9][0-9]{5}$/).required(),
            profilePhoto: Joi.string()
                .allow('')
                .pattern(/^[A-Za-z0-9+/=]+$/)
                .messages({
                    "string.pattern.base": "Profile photo must be a valid Base64 string"
                })
        }).min(1).unknown(false),
        params: Joi.object({
            userId: objectId.required()
        }).unknown(false)
    },
    deleteUser: {
        body: emptyObject(),
        params: Joi.object({
            userId: objectId.required()
        }).unknown(false)
    }
};

export default userSchemas;