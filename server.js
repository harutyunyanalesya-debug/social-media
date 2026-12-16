import http from "http";
import express from "express";
import route from "./src/routes/index.js";
import mongoose from "mongoose";
import dns from "node:dns";
import { error } from "node:console";
import cors from "cors";
import _db from "./src/database/postgres.db.js";
import { Server } from "socket.io";
import UserService from "./src/services/user.service.js";
import jwt from "jsonwebtoken";
import SocketService from "./src/services/socket.service.js";

dns.setServers(["8.8.8.8", "1.1.1.1"]);
dns.setDefaultResultOrder("ipv4first");



const app = express();

app.use(cors({
    origin: "*",
    methods: ["GET","POST","PATCH","PUT","DELETE"]
}));

app.use(express.json());   // body-n parse a anum

app.use("/api", route);

// app.get("/a",(req,res) =>{         //url, controller
//     res.send("hello");
// })

app.use("/avatars",express.static("./uploads"))    //bolori hamar hasanelia

const server = http.createServer(app);

const socket = new SocketService();
socket.initialize(server);

socket.connect();


_db.initialize()
.then(a =>
    console.log("postgreSQL is connected")
)
.catch(()=>console.log("PostgreSQL connection error"));

server.listen(3000,()=>{
    console.log('server is running on 3000 Port');
});