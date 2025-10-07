import React from 'react'
import products from '../data/products'
import ProductCard from '../components/ProductCard'


export default function Home({onAdd}){
return (
<div className="container" style={{paddingTop:18}}>
<h2>Latest items</h2>
<div style={{marginTop:12}} className="grid">
{products.map(p=> <ProductCard key={p.id} p={p} onAdd={onAdd} />)}
</div>
</div>
)
}