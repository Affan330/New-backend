import dotenv from "dotenv"
import express from "express"

import connectdb from "./db/index.js"

const app = express()

dotenv.config({
    path : './env'
})

connectdb()














/*
;( async () => {              // how to connect database
    try {
      await  mongoose.connect(`${process.env.MONGODB_URL}/ ${DB_NAME}`)

      app.on("error", (error) => {
        console.log("ERROR : application not able to talk", error );
        throw error
      })

      app.listen(process.env.PORT, () => {
         console.log(`App is listening on port ${process.env.PORT}`);
         
      })

    } catch (error) {
        console.error("ERROR", error)
        throw err
    }
})()

*/