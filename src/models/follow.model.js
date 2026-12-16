import { EntitySchema, JoinColumn } from "typeorm";

const follow = new EntitySchema({
    name:"follow",
    tableName:"Follows",

    columns:{
        id:{
            type:"uuid",
            primary:true,
            generated:"uuid",
            nullable:false
        },
        following_user_id:{
            type:"uuid",
            nullable:false
        },
        followed_user_id:{
            type:"uuid",
            nullable:false
        }

        
        
    },
    relations:{
        following_user:{
            target:"user",
            type:"many-to-one",
            joinColumn:{
                name:"following_user_id"
            }
        },
        followed_user:{
            target:"user",
            type:"many-to-one",
            joinColumn:{
                name:"followed_user_id"
            }
        }
    }
})

export default follow;