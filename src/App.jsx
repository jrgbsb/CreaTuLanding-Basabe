import React from "react";
import NavBar from "./components/NavBar.jsx";
import ItemListContainer from "./components/ItemListContainer.jsx";

function App() {
  return (
    <>
      <NavBar />
      <ItemListContainer mensaje="¡Bienvenido a Aragon Store!" />
    </>
  );
}

export default App;
