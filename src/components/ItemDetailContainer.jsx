import React from "react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductoPorId } from "../data/productos";
import ItemDetail from "./ItemDetail";

function ItemDetailContainer() {
  const [producto, setProducto] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    getProductoPorId(id)
      .then((res) => setProducto(res))
      .catch((err) => console.error(err));
  }, [id]);

  return (
    <div className="container my-4">
      {producto ? <ItemDetail producto={producto} /> : <p>Cargando producto...</p>}
    </div>
  );
}

export default ItemDetailContainer;
