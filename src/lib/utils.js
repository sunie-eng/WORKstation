export function computeCharge(baseRate, distanceKm, travelFeePerKm, tip=0){
const travel = Math.max(0, distanceKm) * travelFeePerKm
const subtotal = baseRate + travel
const tax = parseFloat((subtotal * 0.075).toFixed(2))
const total = parseFloat((subtotal + tax + tip).toFixed(2))
return { baseRate, travel, tax, tip, total }
}