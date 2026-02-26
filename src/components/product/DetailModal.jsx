export default function DetailModal({ product, onClose }) {
  if (!product) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-slate-900 rounded-2xl p-6 w-[90%] max-w-md text-white space-y-4"
      >
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full max-h-52 object-contain"
        />

        <div>
          <h2 className="text-lg font-bold">{product.title}</h2>
          <p className="text-amber-400 font-bold">${product.price}</p>
        </div>

        <p className="text-slate-400 text-sm">
          {product.description}
        </p>

        <div className="flex justify-between text-sm">
          <p className="text-yellow-400">
            ⭐ {product.rating}
          </p>

          <p className={`font-medium ${
            product.stock > 0 ? "text-green-400" : "text-red-400"
          }`}>
            Stock: {product.stock}
          </p>
        </div>

        <button
          onClick={onClose}
          className="bg-red-500 hover:bg-red-600 w-full py-2 rounded-lg font-semibold transition"
        >
          Close
        </button>
      </div>
    </div>
  );
}
