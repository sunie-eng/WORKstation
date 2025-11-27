import { io } from 'socket.io-client'


const SERVER = import.meta.env.VITE_SERVER_URL || 'http://localhost:4000'
export const socket = io(SERVER, { autoConnect: false })


export function initSocket(token){
socket.auth = { token }
socket.connect()
}


export function sendLocationUpdate(data){
socket.emit('location:update', data)
}


export function subscribe(event, cb){
socket.on(event, cb)
return ()=> socket.off(event, cb)
}