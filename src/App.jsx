import { useState } from "react";
import "./App.css";
import ProductList from "./components/product/ProductList";

function App() {
  return (
    <>
      <h1 className="text-3xl font-black text-yellow-400">Product List</h1>
      <ProductList />
    </>
  );
}

export default App;
