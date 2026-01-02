import moongose from 'mongoose';
import { DB_NAME } from '../Constant.js';
import dotenv from 'dotenv'
dotenv.config();

const dbconnect = async ()=> {
    try {
        const connectionInstance = await moongose.connect(`${process.env.Mongo_Url}/${DB_NAME}`);
         console.log(`\n Mongo Db Connected At Host: ${connectionInstance.connection.host}`);
    } catch (error) {
         console.log(`Error Connecting DataBase : `,error)
    }
}

export default dbconnect;
