import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Home() {
  return (
    <div className="container">
      <h1>Products</h1>
      <div className="products">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

export default Home;
