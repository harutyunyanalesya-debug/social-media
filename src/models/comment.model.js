import { EntitySchema } from "typeorm";
import post from "./post.model.js";

const comment = new EntitySchema({
    name:"comment",
    tableName:"Comments",

    columns:{
        id:{
            type:"uuid",
            primary:true,
            generated:"uuid",
            nullable:false
        },
        post_id:{
            type:"uuid",
            nullable:false
        },
        user_id:{
            type:"uuid",
            nullable:false
        },
        body:{
            type:"text",
            nullable:true
        },
        created_at:{
            createDate:true
        },
        updated_at:{
            updateDate:true
        },
        deleted_at:{
            deleteDate:true
        }
    }
})

export default comment;