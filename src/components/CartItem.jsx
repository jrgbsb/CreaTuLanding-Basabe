import React from "react";
import { useCart } from "../context/CartContext";

function CartItem({ item }) {
  const { updateQty, removeItem } = useCart();

  return (
    <div className="d-flex align-items-center justify-content-between border p-2 mb-2">
      <div>
        <h6>{item.nombre}</h6>
        <p className="mb-0">Precio: ${item.precio} x {item.cantidad} = ${item.precio * item.cantidad}</p>
      </div>
      <div className="d-flex align-items-center">
        <input type="number" min="1" value={item.cantidad} onChange={(e) => updateQty(item.id, Math.max(1, parseInt(e.target.value) || 1))} style={{ width: "80px" }} />
        <button className="btn btn-danger ms-2" onClick={() => removeItem(item.id)}>Eliminar</button>
      </div>
    </div>
  );
}

export default CartItem;
