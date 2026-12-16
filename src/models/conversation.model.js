import { EntitySchema } from "typeorm";

const conversation = new EntitySchema({
    name:"conversation",
    tableName:"Conversations",
    columns:{
        id:{
            type:"uuid",
            primary:true,
            generated:"uuid",
            nullable:false,
            unique:true
        },
        user1_id:{
            type:"uuid",
            nullable:false
        },
        user2_id:{
            type:"uuid",
            nullable:false
        },
        last_message:{
            type:"text",
            nullable:true
        },
        last_message_at:{
            type:"timestamp"
        },
        unread_count: {
            type: "integer",
            default: 0
        },
        is_online: {
            type: "boolean",
            default: false
        }
    },
    uniques:[
        {
            name:"inch uzum es gri axper",
            columns:["user1_id","user2_id"]
        }
    ]
});

export default conversation;