import { motion } from "framer-motion";

const CategoryCard = ({ category, onClick, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, type: "spring", stiffness: 300, damping: 25 }}
      whileHover={{ scale: 1.03, y: -4 }}
      whileTap={{ scale: 0.97 }}
      onClick={() => onClick?.(category.id)}
      className="relative group cursor-pointer overflow-hidden rounded-xl h-[160px] shadow-elevation-1 hover:shadow-elevation-3 transition-all duration-500 will-change-transform"
    >
      {category.hasImage ? (
        <>
          <div className="absolute inset-0 z-0">
            <img alt={category.name} className="w-full h-full object-cover opacity-85 group-hover:scale-110 transition-transform duration-700 ease-out-expo" src={category.image} loading="lazy" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        </>
      ) : (
        <>
          <div className="absolute inset-0 z-0 flex flex-col items-center justify-center bg-surface-container-high group-hover:bg-secondary-container transition-colors duration-500">
            <span className="material-symbols-outlined text-[52px] text-primary group-hover:text-on-secondary-container transition-colors duration-500 mb-unit">{category.icon}</span>
          </div>
          <div className="absolute inset-0 border-2 border-transparent group-hover:border-secondary-container/30 rounded-xl transition-all duration-500" />
        </>
      )}
      <div className="relative z-10 p-stack-sm h-full flex flex-col justify-end">
        <span className={`font-label-lg text-label-lg tracking-wide drop-shadow-lg ${category.hasImage ? "text-white" : "text-on-surface group-hover:text-on-secondary-container transition-colors duration-500"}`}>
          {category.name}
        </span>
      </div>
    </motion.div>
  );
};

export default CategoryCard;
