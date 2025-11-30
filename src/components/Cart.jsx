import React from "react";
import { useCart } from "../context/CartContext";
import CartItem from "./CartItem";
import { Link, useNavigate } from "react-router-dom";

function Cart() {
  const { cart, subtotal, clearCart } = useCart();
  const navigate = useNavigate();

  if (!cart.items.length) {
    return (
      <div className="container my-4">
        <h3>Tu carrito está vacío</h3>
        <Link to="/">Volver al catálogo</Link>
      </div>
    );
  }

  return (
    <div className="container my-4">
      <h3>Carrito</h3>
      {cart.items.map(i => <CartItem key={i.id} item={i} />)}
      <div className="mt-3">
        <h5>Subtotal: ${subtotal}</h5>
        <div className="mt-3">
          <button className="btn btn-secondary me-2" onClick={() => clearCart()}>Vaciar carrito</button>
          <button className="btn btn-success" onClick={() => navigate("/checkout")}>Finalizar compra</button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
