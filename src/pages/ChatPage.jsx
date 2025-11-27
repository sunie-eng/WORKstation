import React from 'react'
import { useParams } from 'react-router-dom'
import Chat from '../components/Chat'


export default function ChatPage(){
const { threadId } = useParams()
const user = { id: 'customer1', token: null }


return (
<div className="max-w-2xl">
<h2 className="text-xl font-semibold mb-2">Chat</h2>
<Chat threadId={threadId} user={user} />
</div>
)
}