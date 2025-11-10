const productos = [
  {
    id: "1",
    nombre: "Croquetas Premium Gato",
    categoria: "gatos",
    precio: 1200,
    descripcion: "Alimento balanceado para gatos adultos.",
    imagen: "https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.purina.com.ar%2Fcatchow%2Fproductos%2Festerilizados-pescado&psig=AOvVaw2yScBh5k8Hb2iphtQHBBxR&ust=1762876076962000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCLj4wqT355ADFQAAAAAdAAAAABAEhttps://placekitten.com/400/300",
  },
  {
    id: "2",
    nombre: "Cama Suave para Gato",
    categoria: "gatos",
    precio: 3400,
    descripcion: "Cama acolchonada con funda lavable.",
    imagen: "https://placekitten.com/401/300",
  },
  {
    id: "3",
    nombre: "Croquetas Perro Mediano",
    categoria: "perros",
    precio: 2500,
    descripcion: "Nutrición completa para perros medianos.",
    imagen: "https://place-puppy.com/400x300",
  },
  {
    id: "4",
    nombre: "Correa reforzada",
    categoria: "accesorios",
    precio: 800,
    descripcion: "Correa resistente de nylon trenzado.",
    imagen: "https://via.placeholder.com/400x300?text=Correa",
  },
];

export const getProductos = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(productos), 500);
  });
};

export const getProductoPorId = (id) => {
  return new Promise((resolve) => {
    const producto = productos.find((p) => p.id === id);
    setTimeout(() => resolve(producto), 500);
  });
};
