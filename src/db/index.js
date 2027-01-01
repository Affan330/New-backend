import mongoose from "mongoose"
import { DB_NAME } from "../constants.js"

const connectdb = async () => {
      try {
      const connectionINS = await  mongoose.connect(`${process.env.MONGODB_URL}/ ${DB_NAME}`)
      console.log(`Mongo DB connected !! DB host : ${connectionINS.connection.host}`);
      

    } catch (error) {
        console.error("MongoDB connection failed", error)
        process.exit(1)
    }
}

export default connectdb 