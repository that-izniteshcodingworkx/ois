import joi from "joi";

const congregationSchema={
    addCongregation:{
      body: joi.object({ name:joi.string().trim().min(2).required(),
        zipCode:joi.string().trim().min(6).required()
      }).unknown(false) 
    },
    getCongregation:{
        body:joi.object().unknown(false)
    }
}
export default congregationSchema;