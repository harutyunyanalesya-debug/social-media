import Joi from "joi";

const addPostValidator = Joi.object({
    title: Joi.string().required().min(6).max(25),
    body: Joi.string().required().min(7),
    user_id: Joi.string().required().min(6)
});


export {addPostValidator};