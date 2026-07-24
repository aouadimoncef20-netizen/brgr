import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const Loading = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) { clearInterval(timer); setTimeout(() => navigate("/welcome"), 400); return 100; }
        return prev + 4;
      });
    }, 70);
    return () => clearInterval(timer);
  }, [navigate]);

  return (
    <div className="fixed inset-0 z-[100] bg-primary flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[300px] h-[300px] rounded-full bg-secondary-container/10 blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 w-[200px] h-[200px] rounded-full bg-primary-fixed-dim/10 blur-[80px]" />

      <motion.div className="flex flex-col items-center gap-stack-md relative z-10" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease: "easeOut" }}>
        <div className="relative w-24 h-24">
          <motion.div className="absolute inset-0 rounded-full border-4 border-primary-fixed-dim/20" />
          <motion.div className="absolute inset-0 rounded-full border-4 border-transparent border-t-secondary-container" animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} />
          <motion.div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-secondary-container" animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
        </div>
        <div className="flex flex-col items-center">
          <h1 className="font-display-lg text-display-lg text-primary-fixed leading-none drop-shadow-lg">BRGR</h1>
          <p className="font-label-lg text-label-lg text-primary-fixed-dim uppercase tracking-[0.15em] opacity-80 mt-1">by Hicham Cook</p>
        </div>
      </motion.div>

      <div className="w-64 mt-stack-lg relative z-10">
        <div className="w-full h-1.5 bg-primary-fixed-dim/20 rounded-full overflow-hidden">
          <motion.div className="h-full bg-secondary-container rounded-full" initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 0.3, ease: "easeOut" }} />
        </div>
        <p className="text-center text-primary-fixed-dim/60 text-[12px] font-label-lg mt-2 tracking-wider">{progress < 100 ? "LOADING..." : "WELCOME"}</p>
      </div>
    </div>
  );
};

export default Loading;
