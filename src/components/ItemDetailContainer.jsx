import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ItemDetail from "./ItemDetail";
import { getProductById } from "../services/firestore";
import { productos as mockProductos } from "../data/productos";

function ItemDetailContainer() {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const fetch = async () => {
      try {
        const p = await getProductById(id);
        if (p) setProducto(p);
        else {
          const local = mockProductos.find(m => String(m.id) === String(id));
          setProducto(local || null);
        }
      } catch (err) {
        console.warn("Firestore error, usando mock local", err);
        const local = mockProductos.find(m => String(m.id) === String(id));
        setProducto(local || null);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  if (loading) return <p className="text-center my-4">Cargando producto...</p>;
  if (!producto) return <h3 className="text-center my-4">Producto no encontrado</h3>;

  return (
    <div className="container my-4">
      <ItemDetail producto={producto} />
    </div>
  );
}

export default ItemDetailContainer;
