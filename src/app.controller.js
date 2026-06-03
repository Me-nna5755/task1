

import express from "express"
import { env } from "../config/env.service.js"
import { databaseConnection } from "../src/database/connection.js"

import userRouter from "../src/modules/auth/auth.router.js"
import bookingRouter from "../src/modules/booking/booking.controll.js"

import { errorMiddleware } from "../src/middlewares/error.middleware.js"

export const bootstrap = () => {

    const app = express()

    // DB
    databaseConnection()

    // Middlewares
    app.use(express.json())

    // Routes
    app.use("/auth", userRouter)
    app.use("/booking", bookingRouter)

    // Health check
    app.get("/check-health", (req, res) => {
        res.json({ message: "server is running" })
    })

    // Not found route
    app.all("*", (req, res) => {
        res.status(404).json({ message: "URL not found" })
    })

    // Error middleware (last)
    app.use(errorMiddleware)

    // Server
    app.listen(env.port, () => {
        console.log("Server running on port", env.port)
    })
}