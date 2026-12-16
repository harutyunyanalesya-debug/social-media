import {DataSource} from "typeorm";
import user from "../models/user.model.js";
import post from "../models/post.model.js";
import like from "../models/like.model.js";
import follow from "../models/follow.model.js";
import comment from "../models/comment.model.js";
import notification from "../models/notification.model.js";
import message from "../models/message.model.js";
import conversation from "../models/conversation.model.js";


const _db = new DataSource({
    type:"postgres",
    host:"localhost",
    port:"5432",
    username:"",
    password:"",
    database:"Igrek",

    entities:[user,post,comment,like,follow,notification,message,conversation], //modelner
    logging:false, // log a anum bolor typeorm-i gorcoxutyunnery
    synchronize:true   // avtomat jnjuma, avelacnuma
})


export default _db;