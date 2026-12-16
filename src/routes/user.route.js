import express from "express";
import getUserController from "../controllers/user.controller.js";
import UserController from "../controllers/user.controller.js";
import FollowController from "../controllers/follow.controller.js";
import AuthMiddleware from "../middlewares/auth.middleware.js";
import PostController from "../controllers/post.controller.js";
import multer from "multer";

const userRoute = express.Router();

const options = multer.diskStorage({          //nastroykaner
    destination: (req,file,callback)=>{
        callback(null,"./uploads");
    },
    filename:(req,file,callback) =>{

        callback(null,`${file.originalname}`);
    }
});

const test = multer(
    { storage: options }
);

userRoute.get("/",getUserController.getUsers);
// userRoute.get("/:user_id/following",UserController.getByParam)  // popoxakani anun`user_id: Paramsi mijic vercnum dnum em ed popoxakani mej
userRoute.get("/:id/followers",FollowController.getFollowers);
userRoute.get("/:id/following",FollowController.getFollowing);
// userRoute.get("/:id/follow",AuthMiddleware.isAuthorized);
userRoute.get("/:id/follow/status",AuthMiddleware.isAuthorized,FollowController.getFollowStatus);
userRoute.get("/:userId/posts",AuthMiddleware.isAuthorized,PostController.getPostsById);
userRoute.patch("/me",AuthMiddleware.isAuthorized,UserController.updateUserProfile);
userRoute.patch("/me/password",AuthMiddleware.isAuthorized,UserController.updatePassword);
userRoute.post("/avatar",AuthMiddleware.isAuthorized,test.single("avatar"), UserController.uploadAvatar);
userRoute.get("/online",AuthMiddleware.isAuthorized,UserController.onlineUsers);

userRoute.get("/:id",UserController.getUserId);
export default userRoute;

// test - veradardznuma middleware kanchel enq