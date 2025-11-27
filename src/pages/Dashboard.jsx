import React from 'react'
import LiveTracker from '../components/LiveTracker'


export default function Dashboard(){
return (
<div className="max-w-3xl">
<h2 className="text-xl font-semibold mb-2">Laborer Dashboard</h2>
<p className="mb-3">Activate live tracking when you're en route to a job.</p>
<LiveTracker enabled={true} />
<div className="mt-4">
<h3 className="font-semibold">Pending Jobs</h3>
<div className="mt-2 border rounded p-3">No pending jobs (demo)</div>
</div>
</div>
)
}