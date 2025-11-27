import React, { useEffect, useState } from 'react'
import { socket, initSocket } from '../lib/socket'


export default function Chat({threadId, user}){
const [messages, setMessages] = useState([])
const [text, setText] = useState('')


useEffect(()=>{
if(!socket.connected) initSocket(user?.token)
socket.emit('chat:join', {threadId})


const handler = msg => setMessages(prev => [...prev, msg])
socket.on('chat:message', handler)
return ()=>{
socket.emit('chat:leave', {threadId})
socket.off('chat:message', handler)
}
}, [threadId])


function send(){
if(!text) return
const msg = { threadId, text, from: user?.id || 'anon', ts: Date.now() }
socket.emit('chat:send', msg)
setMessages(prev => [...prev, msg])
setText('')
}


return (
<div className="border rounded p-2">
<div className="h-64 overflow-auto mb-2">
{messages.map((m,i)=> (
<div key={i} className={m.from===user?.id? 'text-right' : 'text-left'}>
<div className="inline-block p-2 rounded bg-slate-100">{m.text}</div>
</div>
))}
</div>
<div className="flex gap-2">
<input value={text} onChange={e=>setText(e.target.value)} className="flex-1 p-2 border rounded" />
<button onClick={send} className="px-4 py-2 bg-blue-600 text-white rounded">Send</button>
</div>
</div>
)
}