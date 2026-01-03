import { useEffect, useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import productData from "./data/products.json";
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";
import ProductDetails from "./pages/ProductDetails";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cartOpen, setCartOpen] = useState(false);

  const productsPerPage = 10;

  useEffect(() => setProducts(productData), []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (localStorage.getItem("theme") === "dark") {
      document.body.classList.add("dark");
    }
  }, []);

  const addToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((i) => i.id === product.id);
      return found
        ? prev.map((i) =>
            i.id === product.id
              ? { ...i, quantity: i.quantity + 1 }
              : i
          )
        : [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQty = (index, delta) => {
    setCart((prev) =>
      prev
        .map((item, i) =>
          i === index
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const removeItem = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const filteredProducts = products.filter((p) => {
    return (
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || p.category === category)
    );
  });

  const last = currentPage * productsPerPage;
  const first = last - productsPerPage;
  const currentProducts = filteredProducts.slice(first, last);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  return (
    <>
      <Navbar
        cartCount={cart.reduce((s, i) => s + i.quantity, 0)}
        onCartClick={() => setCartOpen(true)}
      />

      {cartOpen && (
        <div className="cart-sidebar">
          <div className="cart-header">
            <h3>Your Cart</h3>
            <button onClick={() => setCartOpen(false)}>✖</button>
          </div>

          {cart.length === 0 && <p className="empty">Your cart is empty</p>}

          {cart.map((item, i) => (
            <div key={i} className="cart-item cart-sidebar-item">
              <img src={item.image} alt={item.name} />

              <div style={{ flex: 1 }}>
                <p>{item.name}</p>
                <p>₹{item.price}</p>

                <div className="qty">
                  <button onClick={() => updateQty(i, -1)}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQty(i, 1)}>+</button>
                </div>
              </div>

              <button onClick={() => removeItem(i)}>✖</button>
            </div>
          ))}

          {cart.length > 0 && (
            <>
              <button className="clear-cart-btn" onClick={() => setCart([])}>
                🗑️ Clear Cart
              </button>

              <Link to="/checkout">
                <button
                  className="checkout-btn"
                  onClick={() => setCartOpen(false)}
                >
                  Checkout
                </button>
              </Link>
            </>
          )}
        </div>
      )}

      <div className="container">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <h1 className="title">Products</h1>

                <div className="filters">
                  <input
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setCurrentPage(1);
                    }}
                  />

                  <select
                    value={category}
                    onChange={(e) => {
                      setCategory(e.target.value);
                      setCurrentPage(1);
                    }}
                  >
                    {["All", "Electronics", "Fashion", "Home", "Accessories", "Toys"].map(
                      (c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      )
                    )}
                  </select>
                </div>

                <div className="products">
                  {currentProducts.map((p) => (
                    <Link
                      key={p.id}
                      to={`/product/${p.id}`}
                      style={{ textDecoration: "none", color: "inherit" }}
                    >
                      <div className="card">
                        <img src={p.image} alt={p.name} />
                        <h3>{p.name}</h3>
                        <p className="price">₹{p.price}</p>
                        <button
                          className="add-btn"
                          onClick={(e) => {
                            e.preventDefault();
                            addToCart(p);
                          }}
                        >
                          Add to Cart
                        </button>
                      </div>
                    </Link>
                  ))}
                </div>

                <div className="pagination">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (p) => (
                      <button
                        key={p}
                        className={`page-btn ${
                          p === currentPage ? "active" : ""
                        }`}
                        onClick={() => setCurrentPage(p)}
                      >
                        {p}
                      </button>
                    )
                  )}
                </div>
              </>
            }
          />

          <Route
            path="/product/:id"
            element={<ProductDetails addToCart={addToCart} />}
          />
          <Route
            path="/checkout"
            element={<Checkout cart={cart} clearCart={() => setCart([])} />}
          />
          <Route path="/success" element={<Success />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
