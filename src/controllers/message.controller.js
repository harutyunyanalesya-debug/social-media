import message from "../models/message.model.js";
import MessageService from "../services/message.service.js";

export default class MessageController{
    static async getMessages(req,res){
        try{
            const {userId} = req.params;
            const myId = req.loginedUserId;
            const getMessages = await MessageService.getMessages({userId,myId});
            res.json(getMessages);
        }
        catch(error){
            res.status(500);
            console.log(error);
            res.json({
                message:error.message
            })
        }
    }

    static async getConversation(req,res){
        try{
            const user_id = req.loginedUserId;
            const getConversation = await MessageService.getConversation(user_id);
            res.json(getConversation);
        }
        catch(error){
            res.status(500);
            console.log(error);
            
            res.json({
                message:error.message
            });
        }
    }

    static async saveConversation(req,res){
        try{
            const user1_id= req.loginedUserId;
            const {last_message} = req.body;
            const {last_message_at} = req.body;
            const saveConversation = await MessageService.saveConversation({user1_id,last_message,last_message_at});
            res.json(saveConversation);
        }
        catch(error){
            res.status(500);
            console.log(error);
            res.json({
                message:error.message
            })
        }
    }

    static async updateConversation(req,res){
        try{
            const user1_id= req.loginedUserId;
            const {last_message} = req.body;
            const {last_message_at} = req.body;
            const updateConversation = await MessageService.updateConversation({user1_id,last_message,last_message_at});
            res.json(updateConversation);
        }
        catch(error){
            res.status(500);
            console.log(error);
            res.json({
                message:error.message
            });
        }
    }

    
    static async sendMessage(req,res){
        try{
            const {userId} = req.params;
            const myId = req.loginedUserId;
            const {body} = req.body;
            const sendMessage = await MessageService.sendMessage({userId,myId,body});
            res.json(sendMessage);
        }
        catch(error){
            res.status(500);
            console.log(error);
            res.json({
                message:error.message
            });
        }
    }

    static async deleteMessage(req,res){
        try{
            const {messageId} = req.params;
            const userId = req.loginedUserId;
            const deleteMessage = await MessageService.deleteMessage({messageId,userId});
            res.json(deleteMessage);
        }
        catch(error){
            res.json(500);
            console.log(error);
            res.json({
                message:error.message
            });
        }
    }

    static async updateMesage(req,res){
        try{
            const {userId} = req.params;
            const myId = req.loginedUserId;
            const updateMesage = await MessageService.updateMessage({userId,myId});
            res.json(updateMesage);
        }
        catch(error){
            res.json(500);
            console.log(error);
            res.json({
                message:error.message
            });
        }
    }
}