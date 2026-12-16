import express from "express";
import AuthMiddleware from "../middlewares/auth.middleware.js";
import NotificationController from "../controllers/notification.controller.js";


const notificationRoute = express.Router();

notificationRoute.get("/",AuthMiddleware.isAuthorized,NotificationController.getNotifications);
notificationRoute.patch("/read-all",AuthMiddleware.isAuthorized,NotificationController.updateRead);

export default notificationRoute;