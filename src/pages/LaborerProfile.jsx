import React from 'react'
import { useParams, Link } from 'react-router-dom'


// placeholder: in a real app you'll fetch the laborer by id
export default function LaborerProfile(){
const { id } = useParams()
const l = { id, name: 'John Doe', profession: 'barber', bio: 'Experienced barber', baseRate: 2000 }


return (
<div className="max-w-2xl">
<h2 className="text-xl font-semibold">{l.name}</h2>
<div className="text-sm text-slate-600">{l.profession}</div>
<p className="mt-2">{l.bio}</p>
<div className="mt-4 flex gap-2">
<Link to={`/booking/${l.id}`} className="px-4 py-2 bg-blue-600 text-white rounded">Book</Link>
<Link to={`/chat/${l.id}`} className="px-4 py-2 border rounded">Chat</Link>
</div>
</div>
)
}