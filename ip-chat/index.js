import path from 'path'
import http from 'http'
import express from 'express'
import { Server } from 'socket.io'

const app = express()
const http_server = http.createServer(app)
const socketIO_server = new Server(http_server)

http_server.listen(40000, () => {
    console.log("server is running on 50000")
})

app.get('/', (_, res) => {
    res.sendFile(path.resolve('index.html'))
})

socketIO_server.on('connection', socket => {

    const ip = socket.handshake.address.split(':')[3]
    if (!ip) return socket.disconnect()

    socket.join(ip)
    socket.emit('init', { ip })

    socket.on('message', (data) => {

        // emit to self
        socket.emit('message', {
            message: data.message,
            alignRight: true,
            ip
        })

        // emit to recipient
        socket.to(`${data.recipientIP}`).emit('message', {
            message: data.message,
            alignRight: false,
            ip
        })

    })


    socket.on('disconnnect', () => {
        console.log('socket disconnected')
    })
})