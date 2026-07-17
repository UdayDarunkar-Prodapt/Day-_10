const products = require('./product.json')
console.log('\nActivity1 = Display Product ')

products.forEach(product=> {
    console.log(`${product.name} - ₹${product.price}`)
})

const totalprice = products.map(product=>({
name: product.name,
total: product.price*product.quantity
}))
console.log(totalprice)

console.log('\nActivity3 - Find Available Products')
const availableProducts  = products.filter(product=>product.inStock)
console.log(availableProducts)

// ACTIVITY -5 
console.log('\nActivity4 - Find Expensive Products (>5000)')
const expensiveProducts = products.filter(product=>product.price > 5000)
console.log(expensiveProducts)

// ACTIVITY - 6
console.log('\nActivity6 - Check Product Availability')
products.forEach(product=> {
    const availability = product.inStock ? 'Available' : 'Out of Stock'
    console.log(`${product.name} - ${availability}`)
})

// Activity 7 verify the stock status
console.log('\nActivity7 - Verify Stock Status')
products.forEach(product=> {
    const status = product.inStock && product.quantity > 0 ? 'In Stock' : 'Out of Stock'
    console.log(`${product.name} - ${status} (Qty: ${product.quantity})`)
})

// Activity 8 Calculate Grand Total
console.log('\nActivity8 - Calculate Grand Total (using reduce)')
const grandTotal = products.reduce((total, product)=> {
    return total + (product.price * product.quantity)
}, 0)
console.log(`Grand Total: ₹${grandTotal}`)

// Activity 9 Sort Products by Price
console.log('\nActivity9 - Sort Products by Price (Ascending)')
const sortedByPrice = [...products].sort((a, b) => a.price - b.price)
sortedByPrice.forEach(product => {
    console.log(`${product.name} `)
})

// Activity 10 Display Only Product Names
console.log('\nActivity10 - Display Only Product Names (using map)')
const productNames = products.map(product => product.name)
console.log(productNames)

// Activity 11 Find Product Position
console.log('\nActivity11 - Find Product Position (using findIndex)')
const position = products.findIndex(product => product.name === 'Office Chair')
console.log(`Position of "Office Chair": ${position} (Index)`)
if(position !== -1) {
    console.log(`Product found: ${products[position].name} at index ${position}`)
} else {
    console.log('Product not found')
}
