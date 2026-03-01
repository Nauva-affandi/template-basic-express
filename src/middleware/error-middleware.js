import {
   ResponseError,
   ObjectError
} from '../error/response-error.js'

import { v4 as uuidv4 } from 'uuid'



const generateRequestId =() => {
  const now = new Date()

  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')

  const datePart = `${year}${month}${day}`

  return `nav_${datePart}-${uuidv4()}`
}


const middleware = async (err, req, res, next) => {
   if(!err) next()
   
   const requestId = generateRequestId()
   
   
   try {
      
      if(err instanceof ResponseError) {
         res.status(err.status).json({
            requestId,
            errors: err.message
         }).end()
      }
      
      if(err instanceof ObjectError) {
         res.status(err.status).json({
            requestId,
            errors: err.message
         }).end()
      }
      
      
   } catch(err) {
      console.log(err)
   }
   
}

