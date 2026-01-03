import { Link } from "react-router-dom";

function Success() {
  return (
    <div className="success">
      <h1>🎉 Order Successful</h1>
      <p>Your order has been placed successfully.</p>

      <Link to="/">
        <button className="success-btn">
          Continue Shopping
        </button>
      </Link>
    </div>
  );
}

export default Success;
