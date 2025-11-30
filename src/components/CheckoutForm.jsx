import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { createOrder } from "../services/firestore";
import { useNavigate } from "react-router-dom";

function CheckoutForm() {
  const { cart, subtotal, clearCart } = useCart();
  const [buyer, setBuyer] = useState({ name: "", email: "", phone: "" });
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => setBuyer({ ...buyer, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!buyer.name || !buyer.email) return alert("Completa nombre y email");
    setLoading(true);
    const order = {
      buyer,
      items: cart.items.map(i => ({ id: i.id, nombre: i.nombre, precio: i.precio, cantidad: i.cantidad })),
      total: subtotal,
    };
    try {
      const id = await createOrder(order);
      setOrderId(id);
      clearCart();
    } catch (err) {
      console.error(err);
      alert("Error creando la orden");
    } finally {
      setLoading(false);
    }
  };

  if (orderId) {
    return (
      <div className="container my-4">
        <h3>Gracias por tu compra</h3>
        <p>Tu número de orden es: <strong>{orderId}</strong></p>
        <button className="btn btn-primary" onClick={() => navigate("/")}>Volver a inicio</button>
      </div>
    );
  }

  return (
    <div className="container my-4">
      <h3>Checkout</h3>
      <form onSubmit={handleSubmit} style={{ maxWidth: "500px" }}>
        <div className="mb-2">
          <label>Nombre</label>
          <input name="name" className="form-control" value={buyer.name} onChange={handleChange} />
        </div>
        <div className="mb-2">
          <label>Email</label>
          <input name="email" className="form-control" value={buyer.email} onChange={handleChange} />
        </div>
        <div className="mb-2">
          <label>Teléfono</label>
          <input name="phone" className="form-control" value={buyer.phone} onChange={handleChange} />
        </div>
        <button className="btn btn-success" type="submit" disabled={loading}>
          {loading ? "Procesando..." : "Confirmar compra"}
        </button>
      </form>
    </div>
  );
}

export default CheckoutForm;
