import express from "express";
import PostController from "../controllers/post.controller.js";
import AuthMiddleware from "../middlewares/auth.middleware.js";

const postRoute = express.Router();

postRoute.get("/",AuthMiddleware.isAuthorized, PostController.getPost);

postRoute.post("/", AuthMiddleware.isAuthorized,PostController.addPost);
postRoute.get("/:userId",AuthMiddleware.isAuthorized,PostController.getPosts);
postRoute.put("/:id",AuthMiddleware.isAuthorized,PostController.changePost);
postRoute.delete("/:id",AuthMiddleware.isAuthorized,PostController.deletePost);
postRoute.post("/:_id/like",AuthMiddleware.isAuthorized,PostController.likePost);
postRoute.delete("/:_id/like",AuthMiddleware.isAuthorized,PostController.deleteLike);
postRoute.get("/:_id/comments",AuthMiddleware.isAuthorized,PostController.getComments);
postRoute.post("/:_id/comments",AuthMiddleware.isAuthorized,PostController.addComment);
postRoute.delete("/:postId/comments/:commentId",AuthMiddleware.isAuthorized,PostController.deleteComment);

export default postRoute;