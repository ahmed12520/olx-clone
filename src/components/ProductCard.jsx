import React from 'react'


export default function ProductCard({p, onAdd}){
return (
<div className="card">
<img src={p.img} alt={p.title} />
<h3 style={{margin:'8px 0 4px'}}>{p.title}</h3>
<div style={{color:'#333',fontWeight:700}}>PKR {p.price}</div>
<p style={{color:'#666',fontSize:14}}>{p.desc}</p>
<div style={{display:'flex',justifyContent:'space-between',marginTop:10}}>
<button className="button" onClick={()=>onAdd(p)}>Add to cart</button>
<button className="button ghost">Details</button>
</div>
</div>
)
}