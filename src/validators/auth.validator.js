import joi from "joi";

const registerValidator = joi.object({   // funkkciaja vorin parametr enq talu vor imananq sxala eke te che
    name: joi.string().required().min(2).max(25),
    email: joi.string().email().required(),
    password: joi
        .string()
        .required()
        .min(6)
        .max(25)
        .pattern(/[a-z]/)
        .pattern(/[A-Z]/)
        .pattern(/[0-9]/)
        .pattern(/[!%^@&*]/)
});



const loginValidator = joi.object({
    email: joi.string().email().required(),
    password: joi
        .string()
        .required()
        .min(6)
        .max(25)
        .pattern(/[a-z]/)
        .pattern(/[A-Z]/)
        .pattern(/[0-9]/)
        .pattern(/[!%^@&*]/)

});


export {registerValidator};
export {loginValidator};