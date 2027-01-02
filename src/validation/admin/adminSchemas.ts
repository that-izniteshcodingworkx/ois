import joi from 'joi';

const objectId=joi.string().hex().length(24);

const adminSchems ={
    login :{
        body:joi.object({
            email:joi.string().trim().email().required(),
            password: joi.string().min(8).required()
        }).unknown(false)
    } ,
    sendLink:{
        body:joi.object({
            email:joi.string().trim().email().required()
        }).unknown(false)
    },
    resetPassword:{
        body:joi.object({
            resetPasswordToken:joi.string().hex().length(16).required() ,
              newPassword: joi.string()
                .pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/)
                .required()
                .messages({
                    "string.pattern.base": "Password must be at least 8 characters long and include uppercase, lowercase, number, and special character",
                    "any.required": "Password is required"
                })

        }).unknown(false)
}
}
export default adminSchems