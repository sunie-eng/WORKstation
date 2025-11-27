import axios from 'axios'


const SERVER = import.meta.env.VITE_SERVER_URL || 'http://localhost:4000'
const api = axios.create({ baseURL: SERVER })


export async function fetchLaborers(){
const res = await api.get('/api/laborers')
return res.data
}


export async function matchLaborer(payload){
const res = await api.post('/api/match', payload)
return res.data
}


export default api