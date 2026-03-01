import express from 'express'
import app from './controller.js'


const mainRouter = new express.Router()

app.get('/ping', application.ping)

