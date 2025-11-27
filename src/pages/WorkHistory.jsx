import React from 'react'


export default function WorkHistory(){
const items = [
{id:1, service:'Haircut', date:'2025-07-20', amount:2000},
{id:2, service:'Brake Repair', date:'2025-07-22', amount:8000}
]


return (
<div className="max-w-3xl">
<h2 className="text-xl font-semibold mb-2">Work History</h2>
<div className="space-y-2">
{items.map(i=> (
<div key={i.id} className="border rounded p-3 flex justify-between">
<div>
<div className="font-semibold">{i.service}</div>
<div className="text-sm text-slate-600">{i.date}</div>
</div>
<div className="font-semibold">₦{i.amount}</div>
</div>
))}
</div>
</div>
)
}