import type { Product } from "../../lib/bestsellerData";

function StarRow({ rating }: { rating: number }) {
  const filled = Math.round(rating);
  return (
    <div className="flex items-center gap-2">
      <div className="flex">
        {[1, 2, 3, 4, 5].map((i) => (
          <svg
            key={i}
            width="13"
            height="13"
            viewBox="0 0 20 20"
            className={i <= filled ? "fill-[#FFA41C]" : "fill-gray-300"}
          >
            <path d="M10 1.2l2.7 5.7 6.2.6-4.7 4.2 1.4 6.2L10 14.8 4.4 17.9l1.4-6.2-4.7-4.2 6.2-.6z" />
          </svg>
        ))}
      </div>
    </div>
  );
}

function RankRibbon({ rank }: { rank: number }) {
  return (
    <div
      className="absolute -top-2 left-3 z-10 min-w-[28px] bg-[#B7672C] px-2 pt-1 pb-2 text-center text-xs font-bold text-white"
      style={{ clipPath: "polygon(0 0, 100% 0, 100% 78%, 50% 100%, 0 78%)" }}
    >
      #{rank}
    </div>
  );
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="flex flex-col">
      <a href="#" className="relative mb-3 block">
        <RankRibbon rank={product.rank} />
        <div className="flex aspect-square items-center justify-center border border-gray-100">
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-contain"
          />
          {product.hasVideo && (
            <span className="absolute bottom-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-white/90 shadow">
              <svg width="10" height="10" viewBox="0 0 10 10">
                <polygon points="0,0 10,5 0,10" fill="#111" />
              </svg>
            </span>
          )}
        </div>
      </a>
      <a
        href="#"
        className="mb-1 line-clamp-3 text-sm text-[#007185] hover:text-[#C7511F] hover:underline"
      >
        {product.title}
      </a>
      <div className="mb-1 flex items-center gap-2">
        <StarRow rating={product.rating} />
        <span className="text-xs text-[#007185]">{product.reviews}</span>
      </div>
      {product.price && (
        <span className="text-base text-[#B12704]">{product.price}</span>
      )}
    </div>
  );
}