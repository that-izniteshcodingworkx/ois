import Joi from "joi";

const emptyObject = () => Joi.object({}).unknown(false);

const userOtpSchemas = {
    sendOTP: {
        body: Joi.object({
            email: Joi.string().trim().email().required()
        }).unknown(false),
        params: emptyObject(),
        query: emptyObject()
    },
    verifyOTP: {
        body: Joi.object({
            verifyToken: Joi.string().hex().length(16).required(),
            otp: Joi.string().pattern(/^\d{4}$/).required().messages({
                "string.pattern.base": "OTP must be a 4-digit number",
                "any.required": "OTP is required"
            })
        }).unknown(false),
        params: emptyObject(),
        query: emptyObject()
    }
};

export default userOtpSchemas;
