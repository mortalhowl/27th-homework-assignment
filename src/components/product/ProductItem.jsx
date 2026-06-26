export default function ProductItem({ product, onProduct }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="h-48 bg-gray-50 flex items-center justify-center p-4 relative">
        <img
          src={product.image}
          alt={product.name}
          className="max-h-full object-contain drop-shadow-xl hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-5">
        <h3 className="min-h-[2lh] text-lg font-bold text-gray-900 mb-1 line-clamp-2">
          {product.name}
        </h3>
        <p
          class="text-sm text-gray-500 mb-3 line-clamp-2"
          title={product.shortDescription}
        >
          {product.shortDescription}
        </p>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mt-1">
          <span className="text-xl font-extrabold text-orange-600">
            ${product.price}
          </span>
          <button
            onClick={() => onProduct(product)}
            className="w-full md:w-max bg-amber-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors cursor-pointer"
          >
            Xem chi tiết
          </button>
        </div>
      </div>
    </div>
  );
}
