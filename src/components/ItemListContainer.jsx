import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ItemList from "./ItemList";
import { getProducts, getProductsByCategory } from "../services/firestore";
import { productos as mockProductos } from "../data/productos";

function ItemListContainer({ greeting }) {
  const { categoriaId } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    // Intentar obtener de Firestore, si falla usar mock local
    const fetch = async () => {
      try {
        const data = categoriaId ? await getProductsByCategory(categoriaId) : await getProducts();
        setItems(data);
      } catch (err) {
        console.warn("Firestore error, usando mock local", err);
        const filtered = categoriaId ? mockProductos.filter(p => p.categoria === categoriaId) : mockProductos;
        setItems(filtered);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [categoriaId]);

  return (
    <div className="container my-4">
      <h2 className="text-center mb-4">{greeting || (categoriaId ? `Categoría: ${categoriaId}` : "Catálogo")}</h2>
      {loading ? <p className="text-center">Cargando productos...</p> : <ItemList productos={items} />}
    </div>
  );
}

export default ItemListContainer;
