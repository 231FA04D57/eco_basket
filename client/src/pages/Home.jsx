import React, { useEffect, useState } from "react";
import { api } from "../services/api";
import { useCart } from "../hooks/useCart";
import { Link } from "react-router-dom";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const { add } = useCart();

  useEffect(() => {
    (async () => {
      try {
        const res = await api(`/products?q=${encodeURIComponent(query)}&limit=8`);
        setProducts(res.items);
      } catch (err) {
        console.error(err);
      }
    })();
  }, [query]);

  return (
    <div className="home-container">

      {/* ✅ Search Bar at Top */}
      <div className="home-search-wrapper">
        <input
          type="text"
          className="home-search-box"
          placeholder="Search for fruits, vegetables, groceries..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {/* ✅ HERO BANNER */}
      <section className="hero-banner">
        <h1>Fresh. Organic. Delivered.</h1>
        <p>Shop eco-friendly groceries and essentials at the best prices.</p>
        <button className="hero-btn">Shop now</button>
      </section>

      {/* ✅ POPULAR PRODUCTS */}
      <h2 className="section-title">Popular products</h2>

      <div className="home-product-grid">
        {products.map((p) => (
          <div key={p._id} className="home-card">
            <img src={p.image} alt={p.name} className="home-img" />

            <h3>{p.name}</h3>
            <p className="price">₹{p.price}.00</p>
            <p className="sub-text">{p.description}</p>

            <button className="add-cart-btn" onClick={() => add(p, 1)}>
              Add to cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
