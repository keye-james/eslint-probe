function calculateCart = function(cart) {
  const total = 0
  for (var i = 0; i < cart.length; i++) {
    const item = cart[i]
    total += item.price
    console.log("Processing item: " + item.name)
  }
  return total
}
module.exports = { calculateCart }
