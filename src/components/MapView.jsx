import React from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'


// Fix icon path for bundlers
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
iconRetinaUrl: new URL('leaflet/dist/images/marker-icon-2x.png', import.meta.url).href,
iconUrl: new URL('leaflet/dist/images/marker-icon.png', import.meta.url).href,
shadowUrl: new URL('leaflet/dist/images/marker-shadow.png', import.meta.url).href
})


export default function MapView({center=[6.5244,3.3792], zoom=13, markers=[]}){
return (
<MapContainer center={center} zoom={zoom} style={{height: '60vh', width: '100%'}}>
<TileLayer
url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
attribution="&copy; OpenStreetMap contributors"
/>


{markers.map(m => (
<Marker key={m.id} position={[m.lat, m.lng]}>
<Popup>
<div>
<strong>{m.name}</strong>
<div>{m.profession}</div>
</div>
</Popup>
</Marker>
))}
</MapContainer>
)
}