import jwt from "jsonwebtoken";
import bcrypt from "bcrypt"
import _db from "../database/postgres.db.js";


export default class UserService{
    static user = _db.getRepository("Users");

    static key = "a7";

        static async register(payload){
            const user = await UserService.user.findOne({
            where: {email: payload.email}
            });

            if(user) throw new Error("ays email-y arden ogtagortsel en");

            const passwordHash = await bcrypt.hash(payload.password,2);

            const newUser = UserService.user.create({
                name: payload.name,
                passwordHash: passwordHash,
                email: payload.email
            });

        await UserService.user.save(newUser);

            return newUser;
        }

    static async loginService(payload){
        const user = await UserService.user.findOne({
            where: {email: payload.email}
        });

        
        
        if(!user) throw new Error("ays email-ov user chi haytnabervel");
        const passStugum = await bcrypt.compare(payload.password, user.passwordHash);

        if(!passStugum) throw new Error("passwordy sxal e");

        const token = jwt.sign({
            id:user.id,
            email:user.email
        },UserService.key);

        return{
            user,
            token
        }
    }

    static async verifyService(token){
        const decoded = jwt.verify(token,UserService.key);
        const user = await UserService.user.find({
            where:{id:decoded.id}
        });
        return user;
    }

    static async me(user_id){
        // const user = await UserService.user.findOne({
        //     where:{id:user_id}
        // });

        const user = await this.user
        .createQueryBuilder("u")
        .select([
            "u.id As id",
            "u.username AS username",
            "u.email AS email",
            "u.avatarLink AS avatar",
            "u.bio AS bio",
            "u.isPublic AS isPublic"
        ])
        .where({id:user_id})
        .getRawOne();


        if(!user) throw new Error("user-y chi gtnvel");
        const token = jwt.sign({
            id:user_id
        },UserService.key);
        return {
            user,
            token
        };
    }
}