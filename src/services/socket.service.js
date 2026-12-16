import { Server } from "socket.io";
import jwt from "jsonwebtoken";


class SocketService{

    static key = "a7";
    static _instance;
    io;
    users = new Map();

    constructor(){
        if(!SocketService._instance){
            SocketService._instance = this;
        }
        return SocketService._instance;
    }

    initialize(httpServer){
        this.io = new Server(httpServer, {
            cors:{
                origin:"*",
                methods:["GET","POST","PUT","PATCH","DELETE"],
                allowedHeaders:true
            }
        })
    }

    connect(){
        try{
            this.io.on("connection",(socket) => {
                const {token} = socket.handshake.auth;
                if(!token) throw new Error("Socket error");
                const user = jwt.verify(token, SocketService.key);
                if(!user) throw new Error("Socket error, User not found");
                if(!this.users.has(user.id)) this.users.set(user.id, new Set());
                this.users.get(user.id).add(socket);
                this.io.emit("user_online",{user_id:user.id});
                socket.on("disconnect", () => this.disconnect(socket,user.id));   // henc taby pakuma sockety asuma taby pakvela u kanchvuma disconnect funkcian
            })
        }catch(error){
            console.log(error);
            this.disconnect(socket);
        }
    }

    disconnect(socket,userId){
            console.log(socket.id, "user is disconnected");
            const socketSet = this.users.get(userId);
            if(socketSet.size == 1){
                this.users.delete(userId);
                this.io.emit("user_offline",{user_id:userId});
            }
            else{
                socketSet.delete(socket);
            }
            console.log("Connected Users:", this.users.size);
    }

    sendNotifications(userId,body){  // notifications or message, body mej uxarkel namaknery
        // asuma namak em uxarkum, haskanal ova uxarkel` userId: Gtnel ed useri socketnery u uxarkel saxin namaknery, notificationnery:
        const socketSet = this.users.get(userId);
        if(!socketSet) return;
        socketSet.forEach((socket) => {
            socket.emit("notification",body);
        });
    }

    sendMessage(user_id,message){
        const socketSet = this.users.get(user_id)

        if(!socketSet) return;
        socketSet.forEach((socket)=>{
            socket.emit("message",message)
        })
    }

    deleteMessage(messageId,conversation_with){
        console.log(messageId,conversation_with)
        const socketSet = this.users.get(conversation_with);
        if(!socketSet) return;
        socketSet.forEach((socket) =>{
            socket.emit("message_deleted",{message_id:messageId,conversation_with})
        })
    }

}

export default SocketService;