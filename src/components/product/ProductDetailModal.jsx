export default function ProductDetailModal({ productData, open, onClose }) {
  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 ${open ? "" : "hidden"}`}
    >
      <div
        className="fixed inset-0 bg-gray-500/80 bg-opacity-50 transition-opacity"
        onClick={() => onClose(false)}
      />
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-screen relative z-10 overflow-hidden animate-fade-in-up">
        <button
          onClick={() => onClose(false)}
          className="cursor-pointer absolute top-4 right-4 text-gray-400 hover:text-gray-800 transition-colors z-20"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/2 bg-gray-50 p-8 flex items-center justify-center">
            <img
              src={productData?.image}
              alt={productData?.name}
              className="w-full h-auto object-contain drop-shadow-2xl"
            />
          </div>
          <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {productData?.name}
            </h2>
            <p className="text-3xl font-extrabold text-gray-900 mb-4">$350</p>
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-gray-900 mb-2">
                Mô tả:
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                {productData?.description}
              </p>
            </div>
            <div className="flex items-center space-x-2 mb-8">
              {productData?.quantity > 0 ? (
                <div>
                  <div className="px-3 py-1 bg-green-100 text-green-800 text-xs font-bold rounded-full">
                    Còn hàng
                  </div>
                  <span className="text-sm text-gray-500">
                    Kho: {productData?.quantity} chiếc
                  </span>
                </div>
              ) : (
                <div className="px-3 py-1 bg-green-100 text-green-800 text-xs font-bold rounded-full">
                  Hết hàng
                </div>
              )}
            </div>
            <div className="flex space-x-4">
              <button className="cursor-pointer flex-1 bg-amber-500 text-white font-bold py-3 px-4 rounded-xl hover:bg-orange-600 transition duration-300 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                Thêm vào giỏ
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
