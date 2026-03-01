import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import { mainRouter } from '../http/route.js'
import errorMiddleware from '../middleware/error-middleware.js'


export const web = express()

web.use(express.json())
web.use(cors())
web.use(cookieParser())

web.use(mainRouter)

web.use(errorMiddleware)




