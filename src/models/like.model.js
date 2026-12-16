import { EntitySchema, JoinColumn } from "typeorm";

const like = new EntitySchema({
    name:"like",
    tableName:"Likes",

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
        
    },
    relations:{
       post:{
        target:"post",
        type:"many-to-one",
        joinColumn:{
            name:"post_id"
        }
       },
       user:{
        target:"user",
        type:"many-to-one",
        joinColumn:{
            name:"user_id"
        }
       }
    }
})

export default like;