import { EntitySchema } from "typeorm";

const post = new EntitySchema({
    name:"post",
    tableName:"Posts",

    columns:{
        id:{
            type:"uuid",
            primary:true,
            generated:"uuid",
            nullable:false
        },
        title:{
            type:"varchar",
            nullable:true,
            length:50
        },
        body:{
            type:"varchar",
            nullable:false,
            length:100
        },
        user_id:{
            type:"uuid",
            nullable:false
        },
        likes_count:{
            type: "integer",
            nullable:false
        }
        ,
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
        user:{
            target:"user",
            type:"many-to-one",
            joinColumn:{
                name: "user_id"
            }
        }
    }
})

export default post;