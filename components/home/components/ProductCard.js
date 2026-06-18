import { Star, Plus } from "lucide-react";

export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-md transition-all duration-300 group cursor-pointer">
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover p-4 group-hover:p-2 transition-all duration-300"
        />

        <div className="absolute top-3 left-3">
          <span className="px-2 py-0.5 text-[10px] font-semibold uppercase bg-app-orange text-white rounded-full">
            {product.discount}% OFF
          </span>
        </div>
      </div>

      <div className="p-3.5 text-zinc-700">
        <h3 className="text-sm leading-snug mb-1.5 line-clamp-2">
          {product.name}
        </h3>

        <div className="flex items-center gap-1 mb-2">
          <Star className="size-3 fill-app-warning text-app-warning" />
          <span className="text-xs font-medium">{product.rating}</span>
          <span className="text-xs text-app-text-light">
            ({product.reviews})
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 truncate">
            <span className="text-base font-medium">${product.price}</span>

            <span className="text-xs text-app-text-light">/{product.unit}</span>

            <span className="text-xs text-app-text-light line-through ml-1.5">
              ${product.oldPrice}
            </span>
          </div>

          <button className="size-7 rounded-full bg-app-orange text-white flex items-center justify-center hover:bg-app-orange-dark transition-colors active:scale-95">
            <Plus className="size-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
