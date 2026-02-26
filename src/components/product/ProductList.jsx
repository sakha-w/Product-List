import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import DetailModal from "./DetailModal";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
      })
      .catch((err) => {
        console.error("error", err);
      });
  }, []);

  return (
    <>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 p-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onClick={() => setSelectedProduct(product)} />
      ))}
    </div>

    <DetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      </>
  );
}
