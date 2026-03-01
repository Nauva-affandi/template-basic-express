class ResponseError extends Error {
   constructor(status, message, extra={}, Private={}) {
      if (typeof message === 'string') {
         super(message)
      } else {
         super()
         this.msg = message
      }
      this.status = status
      this.extra = extra
      this.private = Private
   }
}

class ObjectError extends Error {
   constructor(code, obj) {
      super()
      this.status = code
      this.data = obj
   }
}


export { 
   ResponseError,
   ObjectError
}