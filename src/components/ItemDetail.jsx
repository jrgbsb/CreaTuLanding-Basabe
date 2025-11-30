import React, { useState } from "react";
import ItemCount from "./ItemCount";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

function ItemDetail({ producto }) {
  const { addItem } = useCart();
  const [addedQty, setAddedQty] = useState(0);

  const onAdd = (cantidad) => {
    addItem({ id: String(producto.id), nombre: producto.nombre, precio: producto.precio, cantidad });
    setAddedQty(cantidad);
  };

  return (
    <div className="card mx-auto shadow" style={{ maxWidth: "800px" }}>
      <img src={producto.imagen} className="card-img-top" alt={producto.nombre} style={{ height: "350px" }} />
      <div className="card-body text-center">
        <h4>{producto.nombre}</h4>
        <p>{producto.descripcion}</p>
        <p className="fw-bold">${producto.precio}</p>

        {addedQty === 0 ? (
          <ItemCount stock={producto.stock ?? 10} initial={1} onAdd={onAdd} />
        ) : (
          <div>
            <p className="text-success">Agregaste {addedQty} unidad(es)</p>
            <Link to="/cart" className="btn btn-primary me-2">Ir al carrito</Link>
            <Link to="/" className="btn btn-outline-secondary">Seguir comprando</Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default ItemDetail;
