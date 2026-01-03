function Navbar({ cartCount, onCartClick }) {
  const toggleTheme = () => {
    document.body.classList.toggle("dark");
    localStorage.setItem(
      "theme",
      document.body.classList.contains("dark")
        ? "dark"
        : "light"
    );
  };

  return (
    <div className="navbar">
      {/* Home click */}
      <h2
        style={{ cursor: "pointer" }}
        onClick={() => (window.location.href = "/")}
      >
        🛍️ My Ecommerce Store
      </h2>

      <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
        <button onClick={toggleTheme}>🌙 / ☀️</button>

        {/* 🔥 THIS IS THE KEY LINE */}
        <div
          className="nav-cart"
          onClick={onCartClick}
          style={{ cursor: "pointer" }}
        >
          🛒 <span>{cartCount}</span>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
