import express from "express";
import AuthMiddleware from "../middlewares/auth.middleware.js";
import MessageController from "../controllers/message.controller.js";


const messageRoute = express.Router();

messageRoute.get("/conversations",AuthMiddleware.isAuthorized,MessageController.getConversation);
messageRoute.get("/:userId",AuthMiddleware.isAuthorized,MessageController.getMessages);
messageRoute.post("/:userId",AuthMiddleware.isAuthorized,MessageController.sendMessage);
messageRoute.delete("/:messageId",AuthMiddleware.isAuthorized,MessageController.deleteMessage);
messageRoute.patch("/:userId/read",AuthMiddleware.isAuthorized,MessageController.updateMesage);

export default messageRoute;