

import mongoose from "mongoose"
import { env } from "../../config/env.service.js"

export const databaseConnection = async () => {

    try {

        await mongoose.connect(env.databaseURL)

        console.log("DB Connected Successfully")

    } catch (error) {

        console.log("DB Error:", error.message)
        process.exit(1)
    }
}