import { useState } from "react";
import ProductList from "../product/ProductList";
import ProductDetailModal from "../product/ProductDetailModal";
import data from "./../../mockData/data.json";

export default function MainContent() {
  const [products, setProducts] = useState(data);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleProductChange = (product) => {
    setSelectedProduct(product);
    setIsOpen(true);
  };

  return (
    <main className="container flex-1 mx-auto px-4 sm:px-6 lg:px-8 py-4">
      {/* Link img đã hỏng => Lỗi 404 */}
      <ProductList productData={products} onProduct={handleProductChange} />
      <ProductDetailModal
        productData={selectedProduct}
        open={isOpen}
        onClose={setIsOpen}
      />
    </main>
  );
}
