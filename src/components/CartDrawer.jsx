import React from 'react'


export default function CartDrawer({items, onRemove, onClose}){
const total = items.reduce((s,i)=>s + Number(i.price),0).toFixed(2)
return (
<div className="cart-drawer">
<div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
<h3>Cart ({items.length})</h3>
<button className="button ghost" onClick={onClose}>Close</button>
</div>
<hr />
{items.length===0 ? <p style={{padding:8}}>Your cart is empty.</p> : (
items.map(it=> (
<div key={it.id} style={{display:'flex',gap:8,alignItems:'center',margin:'8px 0'}}>
<img src={it.img} alt={it.title} style={{width:64,height:48,objectFit:'cover',borderRadius:6}}/>
<div style={{flex:1}}>
<div style={{fontWeight:700}}>{it.title}</div>
<div style={{color:'#666',fontSize:13}}>PKR {it.price}</div>
</div>
<button className="button ghost" onClick={()=>onRemove(it.id)}>Remove</button>
</div>
))
)}


<hr />
<div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
<strong>Total</strong>
<strong>PKR {total}</strong>
</div>
<div style={{marginTop:12,display:'flex',gap:8}}>
<button className="button">Checkout</button>
<button className="button ghost" onClick={()=>{
localStorage.removeItem('cart'); window.location.reload()
}}>Clear</button>
</div>
</div>
)
}