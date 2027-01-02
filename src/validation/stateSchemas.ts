import Joi from 'joi';

const objectId = Joi.string().hex().length(24);
const emptyObject = () => Joi.object({}).unknown(false);

const stateSchemas = {
    getStates: {
        body: emptyObject()
    },
    addState: {
        body: Joi.object({
            stateName: Joi.string().min(1).required(),
            stateCode: Joi.number().min(1).required()
        }).unknown(false)
    },
    updateState: {
        body: Joi.object({
            stateName: Joi.string().min(1),
            stateCode: Joi.number().min(1)
        }).min(1).unknown(false),
        params: Joi.object({
            stateId: objectId.required()
        }).unknown(false)
    },
    deleteState: {
        body: emptyObject(),
        params: Joi.object({
            stateId: objectId.required()
        }).unknown(false)
    }
};

export default stateSchemas;
