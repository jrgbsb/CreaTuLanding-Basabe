import React from "react";
import { Link } from "react-router-dom";

function Item({ producto }) {
  return (
    <div className="card h-100 shadow-sm">
      <img src={producto.imagen} className="card-img-top" alt={producto.nombre} style={{height: "200px"}} />
      <div className="card-body text-center">
        <h5 className="card-title">{producto.nombre}</h5>
        <p className="card-text">Precio: ${producto.precio}</p>
        <Link to={`/detalle/${producto.id}`} className="btn btn-dark">Ver detalle</Link>
      </div>
    </div>
  );
}

export default Item;
