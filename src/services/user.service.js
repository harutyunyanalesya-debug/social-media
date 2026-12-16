import bcrypt from "bcrypt";    
import _db from "../database/postgres.db.js";
import SocketService from "./socket.service.js";

export default class UserService{
    static user = _db.getRepository("Users");
    static socketService = new SocketService();

    static async getUsers(){
            const user = await UserService.user.find();
            return user;
    }

    static async getUserId(payload){
        // const user = await UserService.user.find({
        //     where:{
        //         id:payload?.id  
        //     }
        // }
        // );
        const user = await this.user
        .createQueryBuilder("u")
        .select([
            "u.id AS id",
            "u.name AS name",
            "u.username AS username",
            "u.phoneNumber AS phoneNumber",
            "u.email AS email",
            "u.avatarLink AS avatarLink",
            "u.birthday AS birthday",
            "u.isPublic AS isPublic",
            "u.role AS role"
        ])
        .where({"id":payload.id})
        .getRawOne();
        return user;
    }

    static async updateUserProfile(payload){
        const user = await UserService.user.findOne({
            where:{id:payload.user_id}
        });
        if(user){
            user.username = payload.body.username,
            user.bio = payload.body.bio,
            user.isPublic = payload.body.isPublic
        }
        const a = await UserService.user.update({
            id: payload.user_id},
        {username: payload.body.username,
        bio: payload.body.bio,
        isPublic: payload.body.isPublic})
        return a;
    }

    static async updatePassword(payload){
        const user = await UserService.user.findOne({
            where:{id:payload.user_id}
        });
        if(user){
            const Passwordistugum = await bcrypt.compare(payload.currentPassword,user.passwordHash);
            if(Passwordistugum){
                const newPasswordHash = await bcrypt.hash(payload.newPassword,2);
                const a = await UserService.user.update(
                {id:payload.user_id},
                {passwordHash:newPasswordHash});
                return a;
            }
        }
    }

    static async uploadAvatar(payload){
        const user = await UserService.user.findOne({
            where:{loginedUserId:payload.loginedUserId}
        });
        if(user){
            const uploadAvatar = await UserService.user.update({
                id:payload.loginedUserId},
            {
                avatarLink:`http://localhost:3000/avatars/${payload.file.originalname}`
            });
            return  {
                avatarLink:`http://localhost:3000/avatars/${payload.file.originalname}`
            };
        }
    }

    static async onlineUsers(user_id){
        const usersKey = this.socketService.users.keys();
        
        return [...usersKey];
    }
}