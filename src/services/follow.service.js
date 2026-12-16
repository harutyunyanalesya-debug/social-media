
import _db from "../database/postgres.db.js";
import NotificationService from "./notification.service.js";
import SocketService from "./socket.service.js";


export default class FollowService{

    static follow = _db.getRepository("Follows");
    static socketService = new SocketService();

    static async followUser(payload){
        const newFollow = FollowService.follow.create({
            followed_user_id:payload.userId,
            following_user_id:payload.following_user_id
        });
        await FollowService.follow.save(newFollow);
        const notification = await NotificationService.SaveNotification({
            user_id:payload.userId,
            sender_id:payload.following_user_id
        },"follow");
                
        this.socketService.sendNotifications(payload.userId, notification);
        return newFollow;
    }
    
    static async unfollowUser(payload){
        const unfollow = await FollowService.follow.delete({
            followed_user_id:payload.userId,
            following_user_id:payload.following_user_id
        });
        return unfollow;
    }

    static async hamematel(payload){
        const a = await FollowService.follow.findOne({
            where:{followed_user_id:payload.followed_user_id,
            following_user_id:payload.following_user_id}
        })
        return a;
    }

    // static async getFollowers(payload){
    //     const followers = await follow.find({
    //         followed_user_id:payload.followed_user_id,
    //         following_user_id: payload.following_user_id
    //     });
    //     return followers;
    // }

    // static async getFollowing(payload){
    //     const following = await follow.find({
    //         following_user_id: payload.following_user_id,
    //         followed_user_id:payload.followed_user_id
    //     });
    //     return following;
    // }


    static async getFollowers(id){
        const followers = await this.follow
        .createQueryBuilder("f")
        .select([
            "f.following_user_id AS following_user_id",
            "f.followed_user_id AS followed_user_id"
        ])
        .where({followed_user_id:id})
        .getRawMany();
        return followers;
    }

    static async getFollowing(id){
        const following = await this.follow
        .createQueryBuilder("f")
        .select([
            "f.following_user_id AS following_user_id",
            "f.followed_user_id AS followed_user_id"
        ])
        .where({following_user_id:id})
        .getRawMany();
        return following;
    }

    static async getFollowStatus(payload){
        const isFollow = await this.follow
        .createQueryBuilder("f")
        .where({
            following_user_id: payload.following_user_id,
            followed_user_id: payload.id
        })
        .getRawOne();
        if(isFollow){
            return ({
                "following" : true
            });
        }
        return({
            "following": false
        });
    }



}