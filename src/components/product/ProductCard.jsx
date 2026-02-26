export default function ProductCard({ product, onClick }) {
  return (
    <div
      className="flex flex-col gap-3 rounded-2xl p-4 cursor-pointer"
      style={{ backgroundColor: '#1a1d2e' }}
      onClick={() => onClick(product)}
    >

      <div className="flex items-center justify-center h-44 overflow-hidden">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="max-h-full max-w-full object-contain"
        />
      </div>

      <h3 className="text-white font-bold text-sm">{product.title}</h3>

      <div className="flex items-center gap-2">
        <span className="text-amber-400 font-bold text-base">${product.price}</span>
      </div>
    </div>
  );
}
