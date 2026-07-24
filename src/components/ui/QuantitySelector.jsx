import { motion } from "framer-motion";

const QuantitySelector = ({ quantity, onIncrease, onDecrease, size = "md" }) => {
  const buttonSize = size === "lg" ? "w-12 h-12" : "w-touch-target-min h-touch-target-min";
  const textSize = size === "lg" ? "font-price-display text-[24px]" : "font-price-display text-price-display";

  return (
    <div className="flex items-center justify-between bg-surface-container-low border border-outline-variant rounded-full h-[64px] px-unit w-full max-w-[200px]">
      <motion.button whileTap={{ scale: 0.9 }} onClick={onDecrease} className={`${buttonSize} flex items-center justify-center rounded-full hover:bg-surface-variant transition-all text-primary`}>
        <span className="material-symbols-outlined">remove</span>
      </motion.button>
      <span className={`${textSize} text-on-surface`}>{quantity}</span>
      <motion.button whileTap={{ scale: 0.9 }} onClick={onIncrease} className={`${buttonSize} flex items-center justify-center rounded-full hover:bg-surface-variant transition-all text-primary`}>
        <span className="material-symbols-outlined">add</span>
      </motion.button>
    </div>
  );
};

export default QuantitySelector;
