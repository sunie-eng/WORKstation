import React from 'react'
import { Link } from 'react-router-dom'


export default function Home(){
return (
<div className="max-w-3xl mx-auto">
<h2 className="text-2xl font-semibold mb-4">Find skilled labor near you</h2>
<p className="mb-4">Connect with barbers, mechanics, electricians and more — instantly.</p>
<div className="flex gap-3">
<Link to="/search" className="px-4 py-2 bg-blue-600 text-white rounded">Find Laborers</Link>
<Link to="/dashboard" className="px-4 py-2 border rounded">Laborer Dashboard</Link>
</div>
</div>
)
}