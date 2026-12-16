import jwt from "jsonwebtoken";

export default class AuthMiddleware{
    static key = "a7";

    static async isAuthorized(req,res,next){
        try{
        const bearerWithtoken = req.headers.authorization;
        if(!bearerWithtoken) throw new Error("unauthorized 1");
        const token = bearerWithtoken.split(" ")[1];
        if(!token) throw new Error("unauthorized 2");
        const decoded = jwt.verify(token,AuthMiddleware.key);
        if(!decoded.id) throw new Error("unauthorized 3");
        req.loginedUserId = decoded.id;
        next();
        }
        catch(error){
            res.status(500);
            res.json({
                message:error.message
            });
        }
    }


    static async isUnAuthorized(req,res,next){
        try{
            const bearerWithtoken = req.headers.authorization;
            if(!bearerWithtoken) return next();
            const token = bearerWithtoken.split(" ")[1];
            if(!token) return next();
            const decoded = jwt.verify(token,AuthMiddleware.key);
            if(!decoded) return next();
            throw new Error("user must be unauthorized");
        }
        catch(error){
            res.json(error);
        }
    }
}