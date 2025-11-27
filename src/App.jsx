import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Search from './pages/Search'
import LaborerProfile from './pages/LaborerProfile'
import Booking from './pages/Booking'
import ChatPage from './pages/ChatPage'
import Dashboard from './pages/Dashboard'
import WorkHistory from './pages/WorkHistory'


export default function App(){
return (
<div className="min-h-screen bg-slate-50">
<header className="p-4 bg-white shadow-sm flex items-center justify-between">
<h1 className="text-xl font-semibold">WORKstation</h1>
<nav className="space-x-4">
<Link to="/">Home</Link>
<Link to="/search">Find Laborers</Link>
<Link to="/dashboard">Dashboard</Link>
</nav>
</header>


<main className="p-4">
<Routes>
<Route path="/" element={<Home />} />
<Route path="/search" element={<Search />} />
<Route path="/laborer/:id" element={<LaborerProfile />} />
<Route path="/booking/:id" element={<Booking />} />
<Route path="/chat/:threadId" element={<ChatPage />} />
<Route path="/dashboard" element={<Dashboard />} />
<Route path="/history" element={<WorkHistory />} />
</Routes>
</main>
</div>
)
}