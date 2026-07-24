import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const TopBar = ({ showBack = true, title = "BRGR", rightActions = true, onBack, className = "", scrolled = false }) => {
  const navigate = useNavigate();
  const handleBack = () => { if (onBack) onBack(); else navigate(-1); };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 flex justify-between items-center w-full px-container-padding h-touch-target-min transition-all duration-500 ${
      scrolled ? "bg-surface/80 backdrop-blur-xl shadow-elevation-1" : "bg-surface/40 backdrop-blur-sm"
    } ${className}`}>
      <div className="flex items-center gap-stack-md">
        {showBack && (
          <motion.button whileHover={{ scale: 1.05, backgroundColor: "rgba(0,0,0,0.05)" }} whileTap={{ scale: 0.9 }} onClick={handleBack}
            className="w-touch-target-min h-touch-target-min flex items-center justify-center rounded-full hover:bg-surface-variant/60 transition-colors">
            <span className="material-symbols-outlined text-primary">arrow_back</span>
          </motion.button>
        )}
        <motion.span initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="font-display-md text-[24px] md:text-display-md font-bold text-primary">{title}</motion.span>
      </div>
      {rightActions && (
        <div className="flex items-center gap-stack-sm">
          {["language", "help"].map((icon) => (
            <motion.button key={icon} whileHover={{ scale: 1.1, backgroundColor: "rgba(0,53,28,0.08)" }} whileTap={{ scale: 0.9 }}
              className="w-10 h-10 md:w-touch-target-min md:h-touch-target-min flex items-center justify-center rounded-full hover:bg-primary/5 transition-colors">
              <span className="material-symbols-outlined text-primary text-[22px] md:text-[24px]">{icon}</span>
            </motion.button>
          ))}
        </div>
      )}
    </header>
  );
};

export default TopBar;
