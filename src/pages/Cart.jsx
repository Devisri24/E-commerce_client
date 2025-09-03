const Cart = ({ cart }) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
      <h2>Your Cart</h2>
      {cart.length === 0 ? <p>No items added</p> : (
        <div>
          {cart.map((c, i) => (
            <div key={i} className="product">
              <h3>{c.name}</h3>
              <p>₹{c.price}</p>
            </div>
          ))}
          <h3>Total: ₹{total}</h3>
        </div>
      )}
    </div>
  );
};

export default Cart;
