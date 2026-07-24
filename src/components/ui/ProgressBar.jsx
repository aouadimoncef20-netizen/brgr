import { motion } from "framer-motion";

const ProgressBar = ({ progress = 0, className = "" }) => {
  return (
    <div className={`w-full h-2 bg-surface-container-high rounded-full overflow-hidden ${className}`}>
      <motion.div className="h-full bg-secondary-container rounded-full" initial={{ width: 0 }} animate={{ width: `${Math.min(progress, 100)}%` }} transition={{ duration: 0.8, ease: "easeOut" }} />
    </div>
  );
};

export default ProgressBar;
