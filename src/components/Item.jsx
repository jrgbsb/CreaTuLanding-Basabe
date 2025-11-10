import React from "react";
import { Link } from "react-router-dom";

function Item({ producto }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm">
        <img src={producto.imagen} className="card-img-top" alt={producto.nombre} />
        <div className="card-body text-center">
          <h5 className="card-title">{producto.nombre}</h5>
          <p className="card-text">${producto.precio}</p>
          <Link to={`/detalle/${producto.id}`} className="btn btn-dark">
            Ver Detalle
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Item;
