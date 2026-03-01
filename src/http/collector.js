

const ping = async (req, res, next) => {
   try {
      res.status(200).send('pong')
   } catch(e) {
      next(e)
   }
}



export default {
   ping,
}