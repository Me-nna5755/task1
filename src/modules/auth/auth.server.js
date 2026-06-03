
import express from "express"
import { env } from "../../../config/env.service.js"
import { databaseConnection } from "../../database/connection.js"

import userRouter from "../auth/auth.router.js"
import bookingRouter from "../src/modules/booking/booking.routes.js"

import { errorMiddleware } from "../src/middlewares/error.middleware.js"

export const bootstrap = () => {

    const app = express()

    databaseConnection()

    app.use(express.json())

    
    app.use("/auth", userRouter)
    app.use("/booking", bookingRouter)

   
    app.get("/check-health", (req, res) => {
        res.status(200).json({
            message: "server is running 🚀"
        })
    })

    
    app.all("*", (req, res) => {
        res.status(404).json({
            message: "URL not found"
        })
    })

    
    app.use(errorMiddleware)

 
    app.listen(env.port, () => {
        console.log(`Server running on port ${env.port} 🚀`)
    })
}