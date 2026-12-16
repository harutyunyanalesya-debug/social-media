// miavorelu enq bolor API-nery routes-i

import express from "express";
import userRoute from "./user.route.js";
import postRoute from "./post.route.js";
import authRouth from "./auth.route.js";
import followRoute from "./follow.route.js";
import notificationRoute from "./notification.route.js";
import messageRoute from "./message.route.js";


const api = express.Router();

api.use("/users", userRoute);
api.use("/posts", postRoute);
api.use("/auth", authRouth);
api.use("/follow",followRoute);
api.use("/notifications",notificationRoute);
api.use("/messages",messageRoute);



export default api;