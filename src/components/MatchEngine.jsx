import React, { useState } from 'react'
import { matchLaborer } from '../lib/api'


export default function MatchEngine({onMatch}){
const [profession, setProfession] = useState('barber')
const [loading, setLoading] = useState(false)


async function find(){
setLoading(true)
try{
const pos = await new Promise((resolve, reject)=> navigator.geolocation.getCurrentPosition(resolve, reject))
const payload = { lat: pos.coords.latitude, lng: pos.coords.longitude, profession }
const res = await matchLaborer(payload)
onMatch(res.match)
}catch(err){
alert('Could not get location or find match')
console.error(err)
}finally{ setLoading(false) }
}


return (
<div className="border rounded p-3">
<label className="block mb-2">Service</label>
<select value={profession} onChange={e=>setProfession(e.target.value)} className="p-2 border rounded mb-2">
<option value="barber">Barber</option>
<option value="mechanic">Auto Mechanic</option>
<option value="electrician">Electrician</option>
</select>
<button onClick={find} disabled={loading} className="px-4 py-2 bg-blue-600 text-white rounded">Find Nearby</button>
</div>
)
}