import PostService from "../services/post.service.js";
import { addPostValidator } from "../validators/post.validator.js";
import jwt from "jsonwebtoken";
import UserService from "../services/auth.service.js";

export default class PostController{

    static async addPost(req,res){
        try{

            // get user id by token (tokeni mijic)
            const{title,body} = req.body;
            
            const{error,value} = addPostValidator.validate({title,body,user_id: req.loginedUserId});
            if(error) throw error;
            
            const post = await PostService.addPost({title,body,user_id: req.loginedUserId});
            res.json(post);
        }

        catch(error){
        res.status(500);
        console.log(error);
            res.json({
            message: error.message
            });
        }
    }

    static async getPost(req,res){
        try{
            const post = await PostService.getPost(req.loginedUserId);
            res.json(post);
        }
        catch(error){
        res.status(500);
            console.log(error)
            res.json({
            message: error.message
            });
        }
    }

    static async getPosts(req,res){
        try{
            const{user_id} = req.params;
            const following_user_id = req.loginedUserId;
            const post = await PostService.getPosts({following_user_id,user_id});
            res.json(post);
        }
        catch(error){
            console.log(error);
            
            res.status(500);
            res.json({
                message:error.message
            });
        }
    }

    static async changePost(req,res){
        try{
            const {id} = req.params;
            const user_id = req.loginedUserId;
            const{title,body} = req.body; 
            const post = await PostService.changePost({id,user_id,title,body});
            res.json(post);
        }
        catch(error){
            res.status(500);
            res.json({
                message:error.message
            });
        }
    }
    static async deletePost(req,res){
        try{
            const{id} = req.params;
            const user_id = req.loginedUserId;
            const deletePost = await PostService.deletePost({id,user_id});
            res.json(deletePost);
        }
        catch(error){
            res.status(500);
            console.log(error);
            
            res.json({
                message:error.message
            });
        }
    }

    static async getPostsById(req,res){
        try{
            const {userId} = req.params;
            const tokenId = req.loginedUserId;
            const post = await PostService.getPostsById({userId,tokenId});
            res.json(post);
        }
        catch(error){
            console.log(error);
            
            res.status(500);
            res.json({
                message:error.message
            });
        }
    }

    static async likePost(req,res){
        try{

            const {_id} = req.params;

            const user_id = req.loginedUserId;

            const like = await PostService.likePost({post_id:_id,user_id});

            res.json(like);

        }
        catch(error){
            res.status(500);
            console.log(error);
            
            res.json({
                message:error.message
            });
        }
    }
    static async deleteLike(req,res){
        try{
            const {_id} = req.params;
            const user_id = req.loginedUserId;
            const deleteLike = await PostService.deleteLike({post_id:_id,user_id});
            res.json(deleteLike);
        }
        catch(error){
            res.status(500);
            console.log(error);
            
            res.json({
                message:error.message
            });
        }
    }

    static async addComment(req,res){
        try{
            const {_id} = req.params;
            const user_id = req.loginedUserId;
            const {body} = req.body;
            const addComment = await PostService.addComment({post_id:_id,user_id,body});
            res.json(addComment);
        }
        catch(error){
            res.status(500);
            console.log(error);
            
            res.json({
                message:error.message
            });
        }
    }
    
    static async getComments(req,res){
        try{
            const {_id} = req.params;
            const user_id = req.loginedUserId;
            const getComments = await PostService.getComments({post_id:_id,user_id});
            res.json(getComments);
        }
        catch(error){
            res.status(500);
            res.json({
                message:error.message
            });
        }
    }

    static async deleteComment(req,res){
        try{
            const {postId} = req.params;
            const user_id = req.loginedUserId;
            const {commentId} = req.params;
            const deleteComment = await PostService.deleteComment({postId,user_id,commentId});
            res.json(deleteComment);
        }
        catch(error){
            res.status(500);
            console.log(error);
            
            res.json({
                message:error.message
            });
        }
    }

}