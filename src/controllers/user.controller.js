import message from "../models/message.model.js";
import UserService from "../services/user.service.js";

export default class UserController{

    static async getUsers(req,res){
        try{
            const users = await UserService.getUsers();
            res.json(users);
        }
        catch(error){
            res.status(500);
            res.json({
                message:error.message
            });
        }
    }

    static async getByParam(req,res){
        // console.log(req.params);
        // res.json();
        const{user_id} = req.params;
        res.json(user_id);
    }

    static async getUserId(req,res){
        try{
            const {id} = req.params;
            const user_id = req.loginedUserId;
            const user = await UserService.getUserId({id,user_id});
            res.json(user);
        }
        catch(error){
            console.log(error);
            res.status(500);
            res.json({
                message:error.message
            });
        }
    }

    static async updateUserProfile(req,res){
        try{
            const user_id = req.loginedUserId;
            const body = req.body;
            const update = await UserService.updateUserProfile({user_id,body});
            res.json(update);
        }
        catch(error){
            res.status(500);
            res.json({
                message:error.message
            });
        }
    }

    static async updatePassword(req,res){
        try{
            const user_id = req.loginedUserId;
            const {currentPassword} = req.body;
            const {newPassword} = req.body;
            const updatePassword = await UserService.updatePassword({user_id,currentPassword,newPassword});
            res.json(updatePassword);
        }
        catch(error){
            res.status(500);
            res.json({
                message:error.message
            })
        }
    }

    static async uploadAvatar(req,res){
        console.log(req.file);
        try{
            const {loginedUserId,file} = req;
            const uploadAvatar = await UserService.uploadAvatar({loginedUserId,file});
            res.json(uploadAvatar);
        }  
        catch(error){
            res.status(500);
            res.json({
                message:error.message
            });
        }
    }

    static async onlineUsers(req,res){
        try{
            const user_id = req.loginedUserId;
            const onlineUsers = await UserService.onlineUsers(user_id);
            res.json(onlineUsers);
        }
        catch(error){
            res.status(500);
            res.json({
                message:error.message
            });
        }
    }
}