import { useNavigate } from "react-router-dom";

function Checkout({ cart, clearCart }) {
  const navigate = useNavigate();

  const increase = (index) => {
    cart[index].quantity += 1;
    localStorage.setItem("cart", JSON.stringify(cart));
    window.location.reload();
  };

  const decrease = (index) => {
    cart[index].quantity -= 1;
    if (cart[index].quantity <= 0) {
      cart.splice(index, 1);
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    window.location.reload();
  };

  const remove = (index) => {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    window.location.reload();
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const placeOrder = () => {
    clearCart();
    localStorage.removeItem("cart");
    navigate("/success");
  };

  return (
    <div className="checkout">
      <h1>Checkout</h1>

      {cart.length === 0 && <p>Your cart is empty.</p>}

      {cart.map((item, index) => (
        <div key={index} className="checkout-item">
          <img
  src={item.image}
  alt={item.name}
  className="checkout-thumb"
/>

          <div className="checkout-info">
            <h3>{item.name}</h3>
            <p>₹{item.price.toLocaleString("en-IN")}</p>

            <div className="checkout-qty">
              <button onClick={() => decrease(index)}>−</button>
              <span>{item.quantity}</span>
              <button onClick={() => increase(index)}>+</button>
            </div>

            <button
              className="checkout-remove"
              onClick={() => remove(index)}
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      {cart.length > 0 && (
        <>
          <h2>Total: ₹{total.toLocaleString("en-IN")}</h2>

          <button className="place-btn" onClick={placeOrder}>
            Place Order
          </button>
        </>
      )}
    </div>
  );
}

export default Checkout;
