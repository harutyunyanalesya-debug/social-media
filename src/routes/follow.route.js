import express from "express";
import FollowController from "../controllers/follow.controller.js";
import AuthMiddleware from "../middlewares/auth.middleware.js";
const followRoute = express.Router();

// followRoute.get("/",FollowController.getUmEmEsFlw);
followRoute.post("/",AuthMiddleware.isAuthorized,FollowController.followUser);
followRoute.delete("/",AuthMiddleware.isAuthorized,FollowController.unfollowUser);
followRoute.post("/",AuthMiddleware.isAuthorized,FollowController.hamematum);
// followRoute.get("/:following_user_id/followers",FollowController.getFollowers);
// followRoute.get("/:followed_user_id/following",FollowController.getFollowing);




export default followRoute;


// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhNWEzZjVhNDY2NWJkZWNmM2IzYmI1YiIsImVtYWlsIjoiSGFydXR5dW55YW5AZ21haWwuY29tIiwiaWF0IjoxNzg0Mjk5MzkwfQ.unBjMHmXDNsG7pw_8h1DiM6_E6EmqasyCgqdpwq4GTs;