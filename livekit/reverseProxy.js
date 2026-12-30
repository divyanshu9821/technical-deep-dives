const httpProxy = require('http-proxy')
const https = require('https')
const fs = require('fs')

const proxy = httpProxy.createProxyServer({
	target: 'http://localhost:7100',
	ws: true
})

const server = https.createServer({
	cert: fs.readFileSync('D:/ssl_cert_key/public_certificate.cert'),
	key: fs.readFileSync('D:/ssl_cert_key/private_key.pem')
}, (req, res)=>{
	proxy.web(req, res)
})

server.on('upgrade', (req, socket, head)=>{
	proxy.ws(req, socket, head)
})

server.listen(6100, ()=>console.log('proxy is running on 6100'))
