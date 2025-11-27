import React from 'react'
import { useParams } from 'react-router-dom'
import PaymentForm from '../components/PaymentForm'
import { computeCharge } from '../lib/utils'


export default function Booking(){
const { id } = useParams()
// placeholder values - wire real values in production
const baseRate = 2000
const distanceKm = 3
const travelFeePerKm = 150
const breakdown = computeCharge(baseRate, distanceKm, travelFeePerKm, 0)


return (
<div className="max-w-2xl">
<h2 className="text-xl font-semibold">Confirm booking</h2>
<div className="mt-2">
<div>Base rate: ₦{breakdown.baseRate}</div>
<div>Travel: ₦{breakdown.travel.toFixed(2)}</div>
<div>Tax: ₦{breakdown.tax.toFixed(2)}</div>
<div className="font-semibold">Total: ₦{breakdown.total}</div>
</div>


<div className="mt-4">
<PaymentForm amount={breakdown.total} />
</div>
</div>
)
}