import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import products from "../data/products.json";

function ProductDetails({ addToCart }) {
  const { id } = useParams();

  const product = products.find(
    (p) => p.id === Number(id)
  );

  // 🟢 Reviews state
  const [reviews, setReviews] = useState([]);
  const [text, setText] = useState("");

  // 🟢 Load reviews from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(`reviews-${id}`);
    if (saved) {
      setReviews(JSON.parse(saved));
    }
  }, [id]);

  // 🟢 Add review
  const addReview = () => {
    if (!text.trim()) return;

    const updated = [...reviews, text];
    setReviews(updated);
    localStorage.setItem(
      `reviews-${id}`,
      JSON.stringify(updated)
    );
    setText("");
  };

  if (!product) {
    return (
      <h2 style={{ textAlign: "center" }}>
        Product not found
      </h2>
    );
  }

  return (
    <div className="product-details">
      <img
        src={product.image}
        alt={product.name}
        className="details-img"
        loading="lazy"
        referrerPolicy="no-referrer"
      />

      <div className="details-info">
        <h1>{product.name}</h1>
        <h2>₹{product.price.toLocaleString("en-IN")}</h2>

        <p>
          This is a high-quality {product.name}. It is
          carefully selected to ensure excellent
          performance, durability, and customer
          satisfaction.
        </p>

        <button
          className="add-btn"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>

        <hr style={{ margin: "25px 0" }} />

        <h3>Customer Reviews</h3>

        {reviews.length === 0 && (
          <p>No reviews yet. Be the first!</p>
        )}

        <ul>
          {reviews.map((r, i) => (
            <li key={i}>⭐ {r}</li>
          ))}
        </ul>

        <div style={{ marginTop: "15px" }}>
          <textarea
            rows="3"
            value={text}
            placeholder="Write your review..."
            onChange={(e) => setText(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #ccc"
            }}
          />

          <button
            className="add-btn"
            style={{ marginTop: "10px" }}
            onClick={addReview}
          >
            Submit Review
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
