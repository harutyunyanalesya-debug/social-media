import NotificationService from "../services/notification.service.js";

export default class NotificationController{


    static async getNotifications(req,res){
        try{
            const user_id = req.loginedUserId;
            const getNotifications = await NotificationService.getNotification({user_id});
            res.json(getNotifications);
        }
        catch(error){
            res.status(500);
            console.log(error);
            res.json({
                message:error.message
            })
        }
    }

    static async updateRead(req,res){
        try{
            const user_id = req.loginedUserId;
            const updateRead = await NotificationService.updateRead({user_id});
            res.json(updateRead);
        }
        catch(error){
            res.status(500);
            console.log(error);
            res.json({
                message:error.message
            })
        }
    }
}