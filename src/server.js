import 'dotenv/config'
import {web} from './application/web.js'
import ip from '../dev/ip.js'



const port = process.env.PORT



web.listen(port, '127.0.0.1', () => {
   console.log(`running on http://${ip}:${port}`)
})


