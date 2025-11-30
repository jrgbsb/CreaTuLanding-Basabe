import React, { useState } from "react";

function ItemCount({ stock = 10, initial = 1, onAdd }) {
  const [qty, setQty] = useState(initial);
  const inc = () => setQty(q => Math.min(q + 1, stock));
  const dec = () => setQty(q => Math.max(q - 1, 1));

  return (
    <div className="d-flex flex-column align-items-center">
      <div className="d-flex align-items-center mb-2">
        <button className="btn btn-outline-secondary" onClick={dec}>-</button>
        <div className="px-3">{qty}</div>
        <button className="btn btn-outline-secondary" onClick={inc}>+</button>
      </div>
      <button className="btn btn-success" onClick={() => onAdd(qty)}>Agregar al carrito</button>
    </div>
  );
}

export default ItemCount;
