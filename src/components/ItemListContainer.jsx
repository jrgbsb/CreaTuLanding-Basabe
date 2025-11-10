import React from "react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductos } from "../data/productos";
import ItemList from "./ItemList";

function ItemListContainer({ greeting }) {
  const [productos, setProductos] = useState([]);
  const { categoriaId } = useParams();

  useEffect(() => {
    getProductos()
      .then((res) => {
        if (categoriaId) {
          setProductos(res.filter((p) => p.categoria === categoriaId));
        } else {
          setProductos(res);
        }
      })
      .catch((error) => console.error(error));
  }, [categoriaId]);

  return (
    <div className="container my-4">
      <h2 className="text-center mb-4">{greeting || "Catálogo de Productos"}</h2>
      <ItemList productos={productos} />
    </div>
  );
}

export default ItemListContainer;
