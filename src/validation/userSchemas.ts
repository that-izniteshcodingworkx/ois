import Joi from 'joi';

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
            firstName: Joi.string().min(1).required(),
            lastName: Joi.string().min(1).required(),
            gender: Joi.string().valid('male', 'female', 'transgender').required(),
            email: Joi.string().email().required(),
            password: Joi.string()
                .min(8)
                .pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&]).+$/)
                .required()
                .messages({
                    "string.min": "Password must be at least 8 characters long",
                    "string.pattern.base": "Password must include uppercase, lowercase, number, and special character",
                    "any.required": "Password is required"
                }),
            stateId: objectId.required(),
            cityId: objectId.required(),
            congregation: Joi.string().min(1).required(),
            zipCode: Joi.number().required()
        }).unknown(false),
        params: emptyObject(),
        query: emptyObject()
    },
    login: {
        body: Joi.object({
            email: Joi.string().email().required(),
            password: Joi.string().min(8).required()
        }).unknown(false),
        params: emptyObject(),
        query: emptyObject()
    },
    updateUser: {
        body: Joi.object({
            firstName: Joi.string().min(1),
            lastName: Joi.string().min(1),
            gender: Joi.string().valid('male', 'female', 'transgender'),
            email: Joi.string().email(),
            stateId: objectId,
            cityId: objectId,
            congregation: Joi.string().min(1),
            zipCode: Joi.number(),
            profilePhoto: Joi.string()
                .allow('')
                .pattern(/^[A-Za-z0-9+/=]+$/)
                .messages({
                    "string.pattern.base": "Profile photo must be a valid Base64 string"
                })
        }).min(1).unknown(false),
        params: Joi.object({
            userId: objectId.required()
        }).unknown(false),
        query: emptyObject()
    },
    deleteUser: {
        body: emptyObject(),
        params: Joi.object({
            userId: objectId.required()
        }).unknown(false),
        query: emptyObject()
    }
};

export default userSchemas;