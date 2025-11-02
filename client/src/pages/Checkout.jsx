import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../hooks/useCart.js";
import { useAuth } from "../hooks/useAuth.js";
import { api } from "../services/api.js";

export default function Checkout() {
  const { cart, total, clear } = useCart();
  const { user, token } = useAuth();

  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const placeOrder = async () => {
    if (!user) {
      window.dispatchEvent(
        new CustomEvent("ecobasket", {
          detail: { type: "info-login" }
        })
      );
      return;
    }

    if (cart.length === 0) return setError("Cart is empty");
    if (!address.trim()) return setError("Address required");

    setError(null);
    setLoading(true);

    try {
      // fake payment delay
      await new Promise((res) => setTimeout(res, 800));

      // create order
      const order = await api("/cart/checkout", {
        method: "POST",
        token,
        body: {
          items: cart.map(({ product, qty }) => ({ product, qty })),
          address
        }
      });

      clear();

      window.dispatchEvent(
        new CustomEvent("ecobasket", {
          detail: {
            type: "toast",
            message: `Order placed #${order._id.slice(-6)}`
          }
        })
      );

      navigate(`/orders/${order._id}`);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-center">
      <div className="checkout-card">
        <h2>Checkout</h2>

        <p className="checkout-summary">
          Items: <strong>{cart.length}</strong> &nbsp; | &nbsp;
          Total: <strong>${total.toFixed(2)}</strong>
        </p>

        <label>Delivery Address</label>
        <textarea
          className="checkout-input"
          rows={3}
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        {error && <p className="checkout-error">{error}</p>}

        <button
          className="checkout-submit"
          onClick={placeOrder}
          disabled={loading}
        >
          {loading ? "Placing..." : "Place Order"}
        </button>

        <p className="checkout-note">
          Payment
        </p>
      </div>
    </div>
  );
}
