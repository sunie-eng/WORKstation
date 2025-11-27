import React, { useEffect, useState } from 'react'
import { sendLocationUpdate } from '../lib/socket'


export default function LiveTracker({enabled=true}){
const [watchId, setWatchId] = useState(null)


useEffect(()=>{
if(!enabled || !('geolocation' in navigator)) return


const id = navigator.geolocation.watchPosition(pos =>{
const { latitude: lat, longitude: lng } = pos.coords
sendLocationUpdate({lat, lng, timestamp: Date.now()})
}, err => console.error(err), { enableHighAccuracy: true, maximumAge: 2000, timeout: 10000 })


setWatchId(id)
return ()=>{
if(id != null) navigator.geolocation.clearWatch(id)
}
}, [enabled])


return (
<div className="text-sm text-muted">Live tracking: {enabled ? 'enabled' : 'disabled'}</div>
)
}