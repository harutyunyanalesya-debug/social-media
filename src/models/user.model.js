import { EntitySchema, JoinColumn } from "typeorm";

const user = new EntitySchema({
    name:"user",  //kodi nersum
    tableName:"Users",

    columns:{
        id:{
            type:"uuid",
            primary:true,
            nullable:false,
            generated:"uuid"
        },
        name:{
            type:"varchar",
            nullable:false,
            length:50
        },
        surname:{
            type:"varchar",
            nullable:true,
            length:100
        },
        phoneNumber:{
            type:"varchar",
            nullable:true,
            length:100
        },
        email:{
            type:"varchar",
            nullable:true,
            length:100
        },
        passwordHash:{
            type:"varchar",
            nullable:false,
            length:255
        },
        avatarLink:{
            type:"varchar",
            nullable:true,
            length:100
        },
        birthday:{
            type:"date",
            nullable:true
        },
        isPublic:{
            type:"bool",
            nullable:false,
            default:true
        },
        role:{
            type:"varchar",
            nullable:false,
            length:100,
            default:"user"
        },
        isVerified:{
            type:"bool",
            nullable:false,
            default:false
        },
        created_at:{
            type:"timestamp",
            nullable:false,
            default:new Date()
        },
        username: {
            type:"varchar",
            nullable:true,
            length:100
        },
        bio: {
            type:"varchar",
            nullable:true,
            length:500
        },
    }
})


export default user;