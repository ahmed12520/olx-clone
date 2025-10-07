const products = Array.from({length:20}).map((_,i)=>({
id: i+1,
title: `Product ${i+1}`,
price: (Math.floor(Math.random()*90)+10) + '.00',
desc: `This is a short description for product ${i+1}. Great condition!`,
img: `https://picsum.photos/seed/prod${i+1}/400/300`
}))


export default products