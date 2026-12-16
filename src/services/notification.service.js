import _db from "../database/postgres.db.js";

export default class NotificationService{

    static notification = _db.getRepository("Notifications");

    static async SaveNotification(payload,type){
        
        const newNotification = NotificationService.notification.create({
            user_id:payload.user_id,
            sender_id:payload.sender_id,
            type,
            body:"duq uneq notification"
        });
        await NotificationService.notification.save(newNotification);
        return newNotification;
    }


    static async getNotification(payload){
        const notofications = await this.notification
            .createQueryBuilder("n")
            .leftJoin("user","u","u.id = n.sender_id")
            .select([
                "n.id AS id",
                "n.type AS type",
                "n.sender_id AS actor_id",
                "u.name AS actor_name",
                "u.avatarLink AS actor_avatar",
                "n.post_id AS post_id",
                "n.read AS read",
                "n.created_at AS created_at"
            ])
            .where({user_id: payload.user_id})
            .getRawMany();
             
        // const notofications = await NotificationService.notification.find({
        //    where:{user_id:payload.user_id}
        // });
        
        return notofications;
    }

    static async updateRead(payload){
        const updateRead = await NotificationService.notification.update({
            user_id:payload.user_id
        },
        {
            read:true
        })
        return updateRead;
    }
}