import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'


export default function Login({onLogin}){
const [email,setEmail] = useState('')
const [pass,setPass] = useState('')
const nav = useNavigate()


function handleLogin(e){
e.preventDefault()
const users = JSON.parse(localStorage.getItem('users')||'[]')
const user = users.find(u=>u.email===email && u.pass===pass)
if(!user) return alert('Invalid credentials or signup first')
localStorage.setItem('currentUser', JSON.stringify({email}))
onLogin({email})
nav('/')
}


return (
<div className="container" style={{paddingTop:20}}>
<div className="auth-box">
<h3>Login</h3>
<form onSubmit={handleLogin}>
<input className="input" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
<input className="input" value={pass} onChange={e=>setPass(e.target.value)} placeholder="Password" />
<button className="button" type="submit">Login</button>
</form>
</div>
</div>
)
}