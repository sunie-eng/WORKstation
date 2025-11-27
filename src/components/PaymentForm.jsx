import React from 'react'


export default function PaymentForm({amount}){
// In production use Stripe Elements & Payment Intents
return (
<div className="border rounded p-3">
<div className="mb-2">Payable: <strong>₦{amount}</strong></div>
<div className="text-sm text-slate-600">This is a placeholder form. Integrate Stripe or another provider on your server for real payments.</div>
<button className="mt-3 px-4 py-2 bg-green-600 text-white rounded">Pay</button>
</div>
)
}