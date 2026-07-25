import { motion } from "framer-motion";

const ProductCard = ({ product, onAddToCart, onClick, index = 0 }) => {
  const isPack = product.category.includes("packs");

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.05, type: "spring", stiffness: 300, damping: 28 }}
      whileHover={{ y: -6 }}
      onClick={() => onClick?.(product)}
      className="card-base flex flex-col group cursor-pointer overflow-hidden rounded-xl border border-outline-variant/10 hover:border-secondary-container/20"
    >
      <div className="relative h-[200px] -mx-stack-md -mt-stack-md mb-stack-md rounded-t-lg overflow-hidden">
        {isPack ? (
          <div className={`w-full h-full ${product.packBg} p-stack-md flex items-center justify-center text-white relative`}>
            <span className="material-symbols-outlined text-[90px] opacity-15 absolute">{product.icon}</span>
            <div className="absolute inset-0 bg-shimmer-gradient bg-[length:200%_100%] opacity-0 group-hover:opacity-30 transition-opacity duration-700" />
            {product.packLabel && <p className="relative z-10 font-display-md text-[24px] opacity-95 tracking-wider drop-shadow-lg">{product.packLabel}</p>}
          </div>
        ) : product.image ? (
          <>
            <img alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out-expo" src={product.image} loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </>
        ) : (
          <div className="w-full h-full bg-surface-container flex items-center justify-center relative">
            <span className="material-symbols-outlined text-[72px] text-primary/20 group-hover:text-primary/30 transition-colors duration-500">{product.icon || "restaurant"}</span>
            <div className="absolute inset-0 bg-shimmer-gradient bg-[length:200%_100%] opacity-0 group-hover:opacity-20 transition-opacity duration-700" />
          </div>
        )}
        {product.tag && (
          <div className={`absolute top-stack-sm right-stack-sm px-3 py-1 rounded-full font-label-lg text-[13px] shadow-elevation-2 backdrop-blur-sm ${
            product.tagColor === "bg-primary" ? "bg-primary/90 text-white" : "bg-secondary-container/90 text-on-secondary-container"
          }`}>{product.tag}</div>
        )}
      </div>

      <div className="flex justify-between items-start mb-unit gap-2">
        <div className="flex-1 min-w-0">
          <h3 className="font-headline-md text-headline-md text-on-surface truncate">{product.name}</h3>
          <p className="text-on-surface-variant text-[14px] leading-snug mt-0.5 line-clamp-2">{product.description}</p>
        </div>
        <div className="text-primary font-price-display text-price-display whitespace-nowrap flex-shrink-0 leading-none mt-1">
          {product.price} <span className="text-[14px] font-label-lg">DA</span>
        </div>
      </div>

      <motion.button whileTap={{ scale: 0.95 }} onClick={(e) => { e.stopPropagation(); onAddToCart?.(product); }}
        className="mt-auto w-full h-[48px] rounded-full font-label-lg flex items-center justify-center gap-2 transition-all duration-300
                   bg-surface-container-high text-on-surface hover:bg-secondary-container hover:text-on-secondary-container hover:shadow-glow-secondary active:scale-[0.98]">
        <span className="material-symbols-outlined text-[20px]">add</span> Add to Order
      </motion.button>
    </motion.div>
  );
};

export default ProductCard;
