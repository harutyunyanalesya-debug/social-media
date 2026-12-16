import { EntitySchema } from "typeorm";

const notification = new EntitySchema({
    name:"notification",
    tableName:"Notifications",

    columns:{                           //id,body,type,read,isConfirmed,user_id,sender_id,post_id,created_at
        id:{
            type:"uuid",
            primary:true,
            generated:"uuid",
            nullable:false
        },
        body:{
            type:"varchar",
            nullable:false
        },
        type:{
            type:"varchar",
            nullable:false
        },
        read:{
            type:"bool",
            nullable:false,
            default:false
        },
        isConfirmed:{
            type:"bool",
            nullable:true,
        },
        user_id:{
            type:"uuid",
            nullable:false,
        },
        sender_id:{
            type:"uuid",
            nullable:false
        },
        post_id:{
            type:"uuid",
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
    },

    relations:{
        user_id:{
            target:"user",
            type:"many-to-one",
            joinColumn:{
                name:"user_id"
            }
        },
        sender_id:{
            target:"user",
            type:"many-to-one",
            joinColumn:{
                name:"sender_id"
            }
        },
        post_id:{
            target:"post",
            type:"many-to-one",
            joinColumn:{
                name:"post_id"
            }
        }
    }
})

export default notification;