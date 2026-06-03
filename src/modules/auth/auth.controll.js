
import {
  registerService,
  loginService,
  getMeService
} from "./auth.server.js"

export const registerController = async (req, res, next) => {
  try {
    const result = await registerService(req.body)
    res.status(201).json(result)
  } catch (err) {
    next(err)
  }
}

export const loginController = async (req, res, next) => {
  try {
    const result = await loginService(req.body)
    res.status(200).json(result)
  } catch (err) {
    next(err)
  }
}

export const getMeController = async (req, res, next) => {
  try {
    const result = await getMeService(req.user.id)
    res.status(200).json(result)
  } catch (err) {
    next(err)
  }
}