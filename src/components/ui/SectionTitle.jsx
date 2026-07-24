import { motion } from "framer-motion";

const SectionTitle = ({ title, action, className = "" }) => {
  return (
    <motion.div className={`flex justify-between items-end mb-stack-md mt-stack-lg ${className}`} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
      <h2 className="font-headline-lg text-headline-lg text-on-surface">{title}</h2>
      {action && (
        <button onClick={action.onClick} className="text-primary font-label-lg flex items-center gap-unit hover:gap-stack-sm transition-all">
          {action.label}
          <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
        </button>
      )}
    </motion.div>
  );
};

export default SectionTitle;
