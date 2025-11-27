const express = require('express')
app.get('/api/laborers', (req,res)=>{
res.json(Array.from(laborers.values()))
})


app.post('/api/match', (req,res)=>{
const { lat, lng, profession } = req.body
if(typeof lat !== 'number' || typeof lng !== 'number') return res.status(400).json({error:'invalid coords'})


let best = null, bestDist = Infinity
for(const l of laborers.values()){
if(l.profession !== profession) continue
const d = Math.hypot(l.lat - lat, l.lng - lng)
if(d < bestDist){ best = l; bestDist = d }
}
if(!best) return res.status(404).json({error:'no match'})
return res.json({ match: best })
})


io.on('connection', socket=>{
console.log('socket connected', socket.id)


socket.on('location:update', data =>{
// broadcast to all — in production you'd broadcast only to relevant room
socket.broadcast.emit('location:update', {id: socket.id, ...data})
})


socket.on('chat:join', ({threadId})=>{
socket.join('thread:'+threadId)
})


socket.on('chat:leave', ({threadId})=>{
socket.leave('thread:'+threadId)
})


socket.on('chat:send', msg =>{
// broadcast to thread
io.to('thread:'+msg.threadId).emit('chat:message', msg)
})


socket.on('disconnect', ()=> console.log('disconnect', socket.id))
})


const PORT = process.env.PORT || 4000
server.listen(PORT, ()=> console.log('server listening on', PORT))