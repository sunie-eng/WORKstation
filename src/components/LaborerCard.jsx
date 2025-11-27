import React from 'react'
import { Link } from 'react-router-dom'


export default function LaborerCard({l}){
return (
<div className="border rounded p-3 flex items-center gap-3">
<div className="w-16 h-16 rounded-full bg-slate-200 flex items-center justify-center">{l.name[0]}</div>
<div className="flex-1">
<div className="font-semibold">{l.name}</div>
<div className="text-sm text-slate-600">{l.profession}</div>
<div className="text-sm text-slate-500">{(l.distanceKm||'--')} km away</div>
</div>
<div>
<Link to={`/laborer/${l.id}`} className="text-blue-600">View</Link>
</div>
</div>
)
}