import express from "express";
import AuthController from "../controllers/auth.controller.js";
import { getUsers } from "../../../server1/src/controllers/users.controllers.js";
import AuthMiddleware from "../middlewares/auth.middleware.js";

const authRoute = express.Router();

authRoute.post("/register",AuthMiddleware.isUnAuthorized,AuthController.register);

authRoute.post("/login",AuthMiddleware.isUnAuthorized, AuthController.login);

authRoute.get("/me",AuthMiddleware.isAuthorized,AuthController.me);


export default authRoute;