import Joi from 'joi';

const objectId = Joi.string().hex().length(24);
const emptyObject = () => Joi.object({}).unknown(false);

const citySchemas = {
    getCities: {
        body: emptyObject(),
        params: emptyObject(),
        query: emptyObject()
    },
    addCity: {
        body: Joi.object({
            cityName: Joi.string().min(1).required(),
            stateId: objectId.required()
        }).unknown(false),
        params: emptyObject(),
        query: emptyObject()
    },
    getCityByStateId: {
        body: emptyObject(),
        params: Joi.object({
            stateId: objectId.required()
        }).unknown(false),
        query: emptyObject()
    },
    updateCity: {
        body: Joi.object({
            cityName: Joi.string().min(1).required()
        }).unknown(false),
        params: Joi.object({
            cityId: objectId.required()
        }).unknown(false),
        query: emptyObject()
    },
    deleteCity: {
        body: emptyObject(),
        params: Joi.object({
            cityId: objectId.required()
        }).unknown(false),
        query: emptyObject()
    }
};

export default citySchemas;
