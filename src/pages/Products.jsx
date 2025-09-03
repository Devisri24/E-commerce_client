import { useEffect, useState } from "react";
import API_URL from "../api";

const Products = ({ addToCart }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const load = async () => {
      const res = await fetch(`${API_URL}/products`);
      const data = await res.json();
      setProducts(data);
    };
    load();
  }, []);

  return (
    <div>
      <h2>Products</h2>
      <div className="product-grid">
        {products.map((p) => (
          <div key={p._id} className="product">
            <img src={p.image} alt={p.name} className="product-img" />
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
            <button onClick={() => addToCart(p)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
