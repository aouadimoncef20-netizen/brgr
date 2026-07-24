import { motion } from "framer-motion";

const LoadingSpinner = ({ fullScreen = true }) => {
  const content = (
    <div className="flex flex-col items-center justify-center gap-stack-md">
      <div className="relative w-20 h-20">
        <motion.div className="absolute inset-0 rounded-full border-[3px] border-surface-container-high" />
        <motion.div className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-secondary-container" animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} />
      </div>
      <motion.div className="flex flex-col items-center" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.4 }}>
        <p className="font-headline-md text-headline-md text-primary">BRGR</p>
        <p className="font-label-lg text-label-lg text-on-surface-variant/60 mt-1">Preparing your experience...</p>
      </motion.div>
    </div>
  );

  if (fullScreen) return <div className="fixed inset-0 z-[100] bg-background flex items-center justify-center">{content}</div>;
  return content;
};

export default LoadingSpinner;
