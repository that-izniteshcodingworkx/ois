import Joi from 'joi';

const objectId = Joi.string().hex().length(24);
const emptyObject = () => Joi.object({}).unknown(false);

const citySchemas = {
    getCities: {
        body: emptyObject(),
    },
    addCity: {
        body: Joi.object({
            cityName: Joi.string().min(1).required(),
            stateId: objectId.required()
        }).unknown(false)
    },
    getCityByStateId: {
        body: emptyObject(),
        params: Joi.object({
            stateId: objectId.required()
        }).unknown(false)
    
    },
    updateCity: {
        body: Joi.object({
            cityName: Joi.string().min(1).required()
        }).unknown(false),
        params: Joi.object({
            cityId: objectId.required()
        }).unknown(false)
    },
    deleteCity: {
        body: emptyObject(),
        params: Joi.object({
            cityId: objectId.required()
        }).unknown(false)
    }
};

export default citySchemas;
