import React from 'react'
import { Link, useNavigate } from 'react-router-dom'


export default function Navbar({cartCount, onOpenCart, user, onLogout}){
const nav = useNavigate()
return (
<div className="nav">
<div className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
<div className="left">
<Link to="/" style={{fontWeight:700,fontSize:18}}>OLX-Clone</Link>
<Link to="/" style={{marginLeft:12}}>Home</Link>
<Link to="/about" style={{marginLeft:12}}>About</Link>
<Link to="/contact" style={{marginLeft:12}}>Contact</Link>
</div>


<div style={{display:'flex',gap:8,alignItems:'center'}}>
{user?.email ? (
<>
<span style={{marginRight:8}}>Hello, {user.email.split('@')[0]}</span>
<button className="button ghost" onClick={onLogout}>Logout</button>
</>
) : (
<>
<button className="button" onClick={()=>nav('/signup')}>Sign up</button>
<button className="button ghost" onClick={()=>nav('/login')}>Login</button>
</>
)}


<button className="button" onClick={onOpenCart} aria-label="open cart">
Cart <span style={{marginLeft:8}} className="badge">{cartCount}</span>
</button>
</div>
</div>
</div>
)
}