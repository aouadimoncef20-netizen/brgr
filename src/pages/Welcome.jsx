import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const Welcome = () => {
  const navigate = useNavigate();
  const handleStart = () => {
    const btn = document.querySelector(".start-btn");
    btn?.classList.add("scale-110", "brightness-125");
    setTimeout(() => navigate("/categories"), 500);
  };

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.3 } } };
  const itemVariants = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 28 } } };

  return (
    <div className="fixed inset-0 overflow-hidden bg-on-background">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="w-full h-full bg-cover bg-center animate-hero-zoom brightness-[0.65] will-change-transform"
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDNSFZ6uQv_X1qJ21cFkGOLb_tQUjuk2tq7_XOQnnVsEugMWdTZyJqjJHQ4GPpIn5W6uhv6rs6LFn04HnBsHJZBHVj2WWzAqCpHNCYABHnSeZtWZBJ4MdtnNNaRXSRzlANJXGZ09mQMvTGdrjgq1rUfBWws3meVc2IVfwjH25odeOO8tjFU96BY3T5pbL66sC_ltDyuUTocA0ZhUf_b2ssQCOmzjEhHCpYuOcxkraTqcOtzOnsgjyae')" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/40" />
      </div>

      <motion.header className="fixed top-0 left-0 z-50 p-4 md:p-container-padding" variants={containerVariants} initial="hidden" animate="visible">
        <motion.div variants={itemVariants} className="flex items-center gap-stack-sm hover:scale-105 transition-transform duration-300 cursor-pointer">
          <img alt="BRGR Logo" className="w-20 h-20 md:w-24 md:h-24 object-contain drop-shadow-2xl"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4BXKGAX8qVgGdlL7gRnaIGdBTmx36ZvV30K39pQkLgqp5l_2MtgC_wRXrQocI8WHh0gj4-uRHyYnc4G68uTg2V2RONXkGGJjzvnkFDAMi7SH0gBCaVjMBPeHReVluZaPlk6L2Jc3JjLTHm9IxRDR4DoPQxe74zFo2Oyg6TvCUpDGyVcQktS8ftG9kZHh_TuLIgMkX0y5vDaK-hyrWdTDho3tSIFgAnqFMYd_0bivIOHkJ_1Pfzm-r" />
          <div className="flex flex-col">
            <span className="font-display-md text-display-md leading-none text-primary-fixed drop-shadow-2xl">BRGR</span>
            <span className="font-label-lg text-label-lg tracking-[0.15em] text-primary-fixed-dim uppercase opacity-80">by Hicham Cook</span>
          </div>
        </motion.div>
      </motion.header>

      <motion.div className="fixed top-0 right-0 z-50 p-4 md:p-container-padding flex gap-stack-sm md:gap-stack-md" variants={containerVariants} initial="hidden" animate="visible">
        {["language", "help"].map((icon) => (
          <motion.button key={icon} variants={itemVariants} whileHover={{ backgroundColor: "rgba(255,255,255,0.15)" }} whileTap={{ scale: 0.9 }}
            className="w-touch-target-min h-touch-target-min rounded-full glass-panel-dark flex items-center justify-center text-on-primary/90 hover:text-on-primary transition-colors">
            <span className="material-symbols-outlined">{icon}</span>
          </motion.button>
        ))}
      </motion.div>

      <main className="relative z-10 flex flex-col items-center justify-center h-full px-4 md:px-container-padding text-center">
        <motion.div initial={{ opacity: 0, y: 40, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
          className="glass-panel-dark p-stack-lg md:p-stack-lg rounded-2xl max-w-4xl w-full shadow-2xl shadow-black/30 flex flex-col items-center gap-stack-md border border-white/5">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.6 }}
            className="font-display-lg text-display-lg text-secondary-container drop-shadow-2xl mb-stack-sm">Welcome to BRGR</motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.6 }}
            className="font-headline-md text-headline-md text-on-primary max-w-2xl leading-tight opacity-90">
            Fresh Burgers. Fresh Ingredients.<br />Made with <span className="text-secondary-fixed-dim font-bold">Passion.</span>
          </motion.p>
          <div className="h-stack-md" />
          <motion.button initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.2, type: "spring", stiffness: 300, damping: 15 }}
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.95 }} onClick={handleStart}
            className="start-btn group relative px-stack-lg py-stack-md bg-secondary-container hover:bg-secondary-fixed transition-all duration-500 rounded-xl shadow-2xl animate-bounce-subtle active:scale-95">
            <div className="flex items-center gap-stack-md">
              <span className="font-headline-md text-headline-md text-on-secondary-container uppercase tracking-tight">Start Ordering</span>
              <span className="material-symbols-outlined text-on-secondary-container text-[40px] group-hover:translate-x-2 transition-transform duration-300">arrow_forward</span>
            </div>
            <div className="absolute inset-0 rounded-xl bg-secondary-container/40 blur-2xl -z-10 scale-110 group-hover:blur-3xl transition-all duration-500" />
          </motion.button>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} transition={{ delay: 1.5, duration: 0.8 }} className="mt-stack-lg flex flex-col items-center gap-unit opacity-60">
            <p className="font-label-lg text-label-lg text-on-primary">Tap anywhere to begin</p>
            <motion.div className="w-1 h-16 rounded-full bg-gradient-to-b from-white/80 to-transparent" animate={{ height: [16, 48, 16] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} />
          </motion.div>
        </motion.div>
      </main>

      <motion.footer initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6, duration: 0.6 }}
        className="fixed bottom-0 left-0 w-full z-10 p-4 md:p-container-padding flex justify-between items-end pointer-events-none">
        <div className="flex items-center gap-stack-sm glass-panel-dark py-unit px-stack-md rounded-full text-on-primary/70">
          <span className="material-symbols-outlined text-[18px]">verified</span>
          <span className="font-label-lg text-label-lg hidden sm:inline">Certified Fresh Daily</span>
          <span className="font-label-lg text-label-lg sm:hidden">Fresh Daily</span>
        </div>
        <div className="flex items-center gap-stack-sm glass-panel-dark py-unit px-stack-md rounded-full text-on-primary/70">
          <span className="material-symbols-outlined text-[18px]">contactless</span>
          <span className="font-label-lg text-label-lg hidden sm:inline">Contactless Payment Ready</span>
          <span className="font-label-lg text-label-lg sm:hidden">Payment Ready</span>
        </div>
      </motion.footer>

      <div className="fixed inset-0 z-40 cursor-pointer" onClick={(e) => { if (e.target.tagName !== "BUTTON" && !e.target.closest("button") && !e.target.closest("header")) handleStart(); }} />
    </div>
  );
};

export default Welcome;
