import UserService from "../services/auth.service.js";
import { loginValidator, registerValidator } from "../validators/auth.validator.js";

export default class AuthController{


static async register(req,res){
    try{
        const {name,password,email} = req.body;

        const {error, value} = registerValidator.validate({name,password,email});

        if(error) throw error;

        const user = await UserService.register({name,password,email});

        res.json(user);
    }
    catch(error){
        console.log(error);
        res.status(500);
        if(error.isJoi)
            res.status(422);
        res.json({
            message: error.message
        });
    }
}

static async login(req,res) {
    try{
        const{email,password} = req.body;

        const {error, value} = loginValidator.validate({email,password});

        if(error) throw error;


        const user = await UserService.loginService({email,password});
        res.json(user);
    }
    catch(error){
        res.status(500);
        console.log(error);
        res.json(error);
    }
}

static async verify(req,res) {
    try{
        const{token} = req.body;
        const user = await UserService.verifyService(token);
        res.json(user);
    }
    catch(error){
        res.status(500);
        console.log(error);
        res.send(error);
    }
}

    static async me(req,res) {
        try{
            const user_id = req.loginedUserId
            const user = await UserService.me(user_id);
            res.json(user);
        }
        catch(error){
            res.status(500);
                console.log(error);
        res.send(error);
        }

    }

}

