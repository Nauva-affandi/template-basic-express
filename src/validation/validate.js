import {ResponseError} from '../error/response-error.js'

const validate = (schema, request) => {
   const result = schema.validate(request, {
      abortEarly: false,
      allowUnknown: false
   })
   if (result.error) {
      throw new ResponseError(400, {
         code: 'validate/error-validation',
         message: result.error.message
      })
   } else {
      return result.value
   }
}

export default validate