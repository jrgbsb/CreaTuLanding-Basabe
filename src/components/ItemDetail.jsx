import React from "react";

function ItemDetail({ producto }) {
  return (
    <div className="card mx-auto shadow" style={{ maxWidth: "600px" }}>
      <img src={producto.imagen} className="card-img-top" alt={producto.nombre} />
      <div className="card-body text-center">
        <h4 className="card-title">{producto.nombre}</h4>
        <p className="card-text">{producto.descripcion}</p>
        <p className="fw-bold">${producto.precio}</p>
        <button className="btn btn-success">Agregar al carrito</button>
      </div>
    </div>
  );
}

export default ItemDetail;
