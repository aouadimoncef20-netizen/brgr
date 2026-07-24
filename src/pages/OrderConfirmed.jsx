import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import useCartStore from "../store/cartStore";

const COLORS = ["#00351c", "#ffba31", "#98d4ab", "#ffdeaa", "#ffffff"];

class ConfettiParticle {
  constructor(w, h) {
    this.x = Math.random() * w;
    this.y = Math.random() * h - h;
    this.size = Math.random() * 10 + 5;
    this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
    this.speedY = Math.random() * 3 + 2;
    this.speedX = Math.random() * 2 - 1;
    this.rotation = Math.random() * 360;
    this.rotationSpeed = Math.random() * 5;
    this.opacity = Math.random() * 0.6 + 0.4;
  }
  update(w, h) { this.y += this.speedY; this.x += this.speedX; this.rotation += this.rotationSpeed; if (this.y > h) { this.y = -20; this.x = Math.random() * w; } }
  draw(ctx) { ctx.save(); ctx.translate(this.x, this.y); ctx.rotate((this.rotation * Math.PI) / 180); ctx.globalAlpha = this.opacity; ctx.fillStyle = this.color; ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size * 0.6); ctx.restore(); }
}

const OrderConfirmed = () => {
  const navigate = useNavigate();
  const clearCart = useCartStore((s) => s.clearCart);
  const canvasRef = useRef(null);
  const [timer, setTimer] = useState(30);

  useEffect(() => { clearCart(); }, [clearCart]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = window.innerWidth, h = window.innerHeight;
    canvas.width = w; canvas.height = h;
    const particles = Array.from({ length: 150 }, () => new ConfettiParticle(w, h));
    let id;
    const animate = () => { ctx.clearRect(0, 0, w, h); particles.forEach((p) => { p.update(w, h); p.draw(ctx); }); id = requestAnimationFrame(animate); };
    animate();
    const resize = () => { w = window.innerWidth; h = window.innerHeight; canvas.width = w; canvas.height = h; };
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(id); window.removeEventListener("resize", resize); };
  }, []);

  useEffect(() => {
    if (timer <= 0) { navigate("/categories"); return; }
    const interval = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer, navigate]);

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.3 } } };
  const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 28 } } };

  return (
    <div className="bg-background text-on-background min-h-screen overflow-hidden font-body-lg">
      <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full pointer-events-none z-10" />

      <header className="flex justify-between items-center w-full px-4 md:px-container-padding h-touch-target-min bg-surface/80 backdrop-blur-md fixed top-0 left-0 z-50">
        <span className="font-display-md text-display-md font-bold text-primary">BRGR</span>
        <div className="flex gap-stack-sm text-primary">
          {["language", "help"].map((icon) => (
            <button key={icon} className="material-symbols-outlined cursor-pointer hover:scale-105 transition-transform duration-200 p-1">{icon}</button>
          ))}
        </div>
      </header>

      <main className="relative flex flex-col items-center justify-center min-h-screen px-4 md:px-container-padding py-stack-lg z-20">
        <div className="absolute inset-0 z-0 overflow-hidden opacity-15 pointer-events-none">
          <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-primary-fixed-dim blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-secondary-fixed blur-[150px]" />
        </div>

        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="glass-panel w-full max-w-2xl rounded-2xl p-stack-lg md:p-stack-lg flex flex-col items-center text-center shadow-elevation-4 shadow-on-surface/10 relative">
          <motion.div variants={itemVariants} className="relative w-32 h-32 mb-stack-md">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <motion.circle className="fill-primary" cx="50" cy="50" r="45" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.6, delay: 0.2, type: "spring", stiffness: 200 }} />
              <motion.path className="stroke-white fill-none stroke-[8]" d="M30 52 L45 65 L70 38" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.div>

          <motion.h1 variants={itemVariants} className="font-headline-lg text-headline-lg text-primary mb-stack-sm tracking-tight">Thank you!</motion.h1>
          <motion.p variants={itemVariants} className="font-body-lg text-body-lg text-on-surface-variant max-w-md mb-stack-lg">Your order has been sent to our kitchen. Enjoy your meal!</motion.p>

          <motion.div variants={itemVariants} whileHover={{ scale: 1.05 }} className="order-pill-gradient mb-stack-lg">
            <p className="font-label-lg text-label-lg opacity-80 mb-1">YOUR ORDER NUMBER</p>
            <h2 className="font-price-display text-price-display font-bold tracking-[0.15em]">#BRGR-882</h2>
          </motion.div>

          <motion.div variants={itemVariants} className="w-full h-48 rounded-xl overflow-hidden mb-stack-lg relative shadow-elevation-2">
            <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent z-10" />
            <img alt="Premium Gourmet Burger" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkDYlbeovCMhSV6cStWwXdkTNyAB3Nxi5TRgFn_WCAKrf9f5NanvmZt5irDCvv2tXfj_8zlHwsVliq-cSbYdWFTzs35P4Fu2V3QbnSw20iQHlgD-0c3fJctrSHiuFtDNRyTPus_UpbURSkRhbKTL8ALM02KvKXvcdrgUam4Y_zuD2l9eDqRuDzclOiaIbbp9rwbROD_WxwKU6XRssofdV2osB51B7DrHlsd8UNinWYAaBukrzvLANw" />
          </motion.div>

          <motion.button variants={itemVariants} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.95 }} onClick={() => navigate("/delivery-tracking")}
            className="w-full max-w-sm h-touch-target-min btn-primary justify-center text-headline-md">Track My Order</motion.button>
          <motion.button variants={itemVariants} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }} onClick={() => navigate("/categories")}
            className="mt-stack-sm w-full max-w-sm h-touch-target-min bg-surface border-2 border-outline-variant/30 text-on-surface rounded-full font-headline-md hover:bg-surface-variant/50 transition-all duration-200">Back to Menu</motion.button>

          <motion.p variants={itemVariants} className="mt-stack-md font-label-lg text-label-lg text-outline/70">Receipt sent to your registered email</motion.p>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="mt-stack-lg text-on-surface-variant/50 font-label-lg text-label-lg">
          Returning to menu automatically in <span className="text-primary font-bold text-headline-md">{timer}</span>s
        </motion.div>
      </main>
    </div>
  );
};

export default OrderConfirmed;
