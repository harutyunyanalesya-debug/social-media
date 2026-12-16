import UserService from "../services/auth.service.js";
import FollowService from "../services/follow.service.js";

export default class FollowController{
    static async followUser(req,res){
        try{
            const{userId} = req.body;
            const following_user_id = req.loginedUserId;
            const follow = await FollowService.followUser({userId,following_user_id});
            res.json(follow);
        }
        catch(error){
            res.status(500);
            res.json({
                message: error.message
            });
        }   
    }

    static async unfollowUser(req,res){
        try{
            const { userId } = req.body;
            const following_user_id = req.loginedUserId;
            const unfollow = await FollowService.unfollowUser({userId,following_user_id});
            res.json(unfollow);
        }
        catch(error){
            res.status(500);
            res.json({
                message:error.message
            });
        }
    }

    static async hamematum(req,res){
        try{
            const{followed_user_id} = req.params;
            const following_user_id = req.loginedUserId;
            const a = await FollowService.hamematel({followed_user_id,following_user_id});
            res.json(a);
        }
        catch(error){
            res.status(500);
            res.json({
                message:error.message
            });
        }
    }

    // static async getFollowers(req,res){
    //     try{
    //         const{following_user_id} =req.params;
    //         const token = req.headers.authorization.split(" ")[1];
    //         const decoded = await UserService.verifyService(token);
    //         const followed_user_id = decoded.id;
    //         const followers = await FollowService.getFollowers({following_user_id,followed_user_id});
    //         res.json(followers);
    //     }
    //     catch(error){
    //         res.status(500);
    //         res.json({
    //             message:error.message
    //         });
    //     }
    // }

    // static async getFollowing(req,res){
    //     try{
    //         const{followed_user_id} =req.params;
    //         const token = req.headers.authorization.split(" ")[1];
    //         const decoded = await UserService.verifyService(token);
    //         const following_user_id = decoded.id;
    //         const following = await FollowService.getFollowing({followed_user_id,following_user_id});
    //         res.json(following);
    //     }
    //     catch(error){
    //         res.status(500);
    //         res.json({
    //             message:error.message
    //         });
    //     }
    // }


    static async getFollowers(req,res){
        try{
            const {id} = req.params;
            const followers = await FollowService.getFollowers(id);
            res.json(followers);
        }
        catch(error){
            res.status(500);
            res.json({
                message:error.message
            });
        }
    }


    static async getFollowing(req,res){
        try{
            const{id} = req.params;
            const following = await FollowService.getFollowing(id);
            res.json(following);
        }
        catch(error){
            res.status(500);
            res.json({
                message:error.message
            });
        }
    }

    static async getFollowStatus(req,res){
        try{
            const {id} = req.params;
            const following_user_id = req.loginedUserId;
            const a = await FollowService.getFollowStatus({id,following_user_id});
            res.json(a);
        }
        catch(error){
            res.status(500);
            res.json({
                message:error.message
            });
        }
    }

}