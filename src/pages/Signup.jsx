import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'


export default function Signup(){
const [email,setEmail] = useState('')
const [pass,setPass] = useState('')
const nav = useNavigate()


function handleSignup(e){
e.preventDefault()
if(!email || !pass) return alert('Fill fields')
const users = JSON.parse(localStorage.getItem('users')||'[]')
if(users.find(u=>u.email===email)) return alert('User exists. Login instead.')
users.push({email,pass})
localStorage.setItem('users', JSON.stringify(users))
alert('Signed up! Now login.')
nav('/login')
}


return (
<div className="container" style={{paddingTop:20}}>
<div className="auth-box">
<h3>Create account</h3>
<form onSubmit={handleSignup}>
<input className="input" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
<input className="input" value={pass} onChange={e=>setPass(e.target.value)} placeholder="Password" />
<button className="button" type="submit">Sign up</button>
</form>
</div>
</div>
)
}