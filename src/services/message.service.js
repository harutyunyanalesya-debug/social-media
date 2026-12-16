import _db from "../database/postgres.db.js";
import SocketService from "./socket.service.js";

export default class MessageService{

    static message = _db.getRepository("Messages");
    static conversation = _db.getRepository("Conversations");

    static socketService = new SocketService();
    
    static async getMessages(payload){
        const message = await this.message
        .createQueryBuilder("m")
        .select([
            "m.id AS id",
            "m.from_id AS from_id",
            "m.to_id AS to_id",
            "m.body AS body",
            "m.read AS read",
            "m.created_at AS created_at" 
        ])
        .where([{from_id: payload.myId, to_id: payload.userId},{to_id: payload.myId, from_id: payload.userId}])
        .getRawMany();
        return message;
    }


    // static async getMessages(payload){
    //     const message = await MessageService.message
    //     .createQueryBuilder("m")
    //     .distinctOn([
    //         'LEAST'
    //     ])
    // }

    static async getConversation(user_id){
        const conv = MessageService.conversation // tabley popoxakani mej
        .createQueryBuilder("c")   
        .select([`case
                    when user1_id =:loginedId then user2_id
                    when user2_id = :loginedId then user1_id
                    end as user_id`,
                "c.last_message AS last_message",
                "c.last_message_at AS last_message_at"])
                .setParameter("loginedId",user_id)
                .where({user1_id:user_id})
                .orWhere({user2_id:user_id});
                
                const conversation = await MessageService.conversation
                .manager
                .createQueryBuilder()
                .addCommonTableExpression(conv,"conv")
                .from("conv","c")    // pg admini select na
                .select([
                    "u.name as username",
                    "u.avatarLink as avatar",
                    "c.user_id as user_id",
                    "c.last_message AS last_message",
                    "c.last_message_at AS last_message_at"
                ])
                .leftJoin("user","u","u.id = c.user_id")
                .getRawMany();
        return conversation;
    }


    //
    static async saveConversation(payload){
        const conversation = {};

        if(payload.user1_id<payload.user2_id){
            conversation.user1_id = payload.user1_id;
            conversation.user2_id = payload.user2_id;
        }
        else{
            conversation.user1_id = payload.user2_id;
            conversation.user2_id = payload.user1_id;
        }

        conversation.last_message = payload.last_message;
        conversation.last_message_at = payload.last_message_at;
        
        const saveConversation = await MessageService.conversation.upsert({
            user1_id: conversation.user1_id,
            user2_id: conversation.user2_id,
            last_message: conversation.last_message,
            last_message_at: conversation.last_message_at
        },["user1_id","user2_id"]);
        return saveConversation;
    }   

    static async sendMessage(payload){
        const msg =  MessageService.message.create({
            from_id: payload.myId,
            to_id : payload.userId,
            body: payload.body
        });
        const message = await MessageService.message.save(msg);

        await MessageService.saveConversation({
            user1_id:message.from_id,
            user2_id:message.to_id,
            last_message:message.body,
            last_message_at:message.created_at
        })
        
        this.socketService.sendMessage(payload.userId,message);

        this.socketService.sendNotifications(payload.to_id,message);
        return message;
    }
    static async deleteMessage(payload){
        const message = await MessageService.message.findOne({
            where:{
                id:payload.messageId,
                from_id:payload.userId
            }
        })
        if(message){
            await MessageService.message.delete({
                id:payload.messageId
            });
        }
        this.socketService.deleteMessage(payload.messageId,message.to_id);
    }

    static async updateMessage(payload){
        const updateRead = await MessageService.message.update({
            from_id: payload.userId,
            to_id: payload.myId,
            read: false
        },{
            read: true
        });
        return updateRead;
    }
}