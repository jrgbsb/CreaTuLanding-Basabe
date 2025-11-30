import React from "react";
import Item from "./Item";

function ItemList({ productos }) {
  return (
    <div className="row">
      {productos.map(prod => (
        <div key={prod.id} className="col-md-4 mb-4">
          <Item producto={prod} />
        </div>
      ))}
    </div>
  );
}

export default ItemList;
