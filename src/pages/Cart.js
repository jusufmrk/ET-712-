function Cart({ cart }) {
  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const tax = subtotal * 0.0816;
  const total = subtotal + tax;

  return (
    <div>
      <h1>Shopping Cart</h1>
      <p>Subtotal: ${subtotal.toFixed(2)}</p>
      <p>NY Tax (8.16%): ${tax.toFixed(2)}</p>
      <h2>Total: ${total.toFixed(2)}</h2>
    </div>
  );
}

export default Cart;
