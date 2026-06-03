
import jwt from "jsonwebtoken"
import { env } from "../../config/env.service.js"

export const auth = (req, res, next) => {

    try {

        const authorization = req.headers.authorization

        if (!authorization) {
            return res.status(401).json({ message: "Token missing" })
        }

        const token = authorization.split(" ")[1]

        if (!token) {
            return res.status(401).json({ message: "Invalid token format" })
        }

        const decoded = jwt.verify(token, env.jwtkey)

        req.user = decoded

        next()

    } catch (error) {
        return res.status(401).json({ message: "Invalid or expired token" })
    }
}