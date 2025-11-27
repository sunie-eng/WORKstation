import React, { useEffect, useState } from 'react'
import MapView from '../components/MapView'
import LaborerCard from '../components/LaborerCard'
import { fetchLaborers } from '../lib/api'
import MatchEngine from '../components/MatchEngine'


export default function Search(){
const [markers, setMarkers] = useState([])
const [list, setList] = useState([])


useEffect(()=>{
async function load(){
const data = await fetchLaborers()
setList(data)
setMarkers(data.map(l=> ({ id: l.id, lat: l.lat, lng: l.lng, name: l.name, profession: l.profession })))
}
load()
}, [])


return (
<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
<div className="md:col-span-2">
<MapView markers={markers} />
</div>
<div className="space-y-3">
<MatchEngine onMatch={m => alert('Matched: '+m.name)} />
<div className="space-y-2">
{list.map(l=> <LaborerCard key={l.id} l={l} />)}
</div>
</div>
</div>
)
}