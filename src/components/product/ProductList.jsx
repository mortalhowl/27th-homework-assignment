import ProductItem from "./ProductItem";

export default function ProductList({ productData, onProduct }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
      {productData.map((product) => (
        <ProductItem key={product.id} product={product} onProduct={onProduct} />
      ))}
    </div>
  );
}
