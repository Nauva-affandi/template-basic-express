import os from 'os'


let isDev = process.env.STATUS || false

let interfaces
let ip = 'localhost'
if(isDev) {
   interfaces = os.networkInterfaces()
   for (const name of Object.keys(interfaces)) {
      for (const iface of interfaces[name]) {
         if (iface.family === 'IPv4' && !iface.internal) {
            ip = iface.address
         }
      }
   }
}

export default ip



