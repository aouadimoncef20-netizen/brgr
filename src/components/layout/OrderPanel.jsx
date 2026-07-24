import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import useCartStore from "../../store/cartStore";

const OrderPanel = () => {
  const navigate = useNavigate();
  const { items, removeFromCart, getSubtotal, getItemCount } = useCartStore();
  const count = getItemCount();
  const subtotal = getSubtotal();

  const handleContinue = () => { if (count > 0) navigate("/cart"); };

  return (
    <aside className="fixed right-0 top-0 h-full w-[400px] bg-surface-container-low/90 backdrop-blur-2xl flex flex-col p-stack-md z-50 shadow-elevation-4 border-l border-outline-variant/20 rounded-l-2xl">
      <div className="flex justify-between items-start mb-stack-md">
        <div>
          <h2 className="font-headline-md text-headline-md text-on-surface">Current Order</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">{count > 0 ? `${count} item${count > 1 ? "s" : ""} selected` : "Your Selection"}</p>
        </div>
        {count > 0 && (
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.9 }} onClick={() => useCartStore.getState().clearCart()}
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-error/10 transition-colors">
            <span className="material-symbols-outlined text-[20px] text-on-surface-variant hover:text-error">delete_outline</span>
          </motion.button>
        )}
      </div>

      <div className="flex-grow overflow-y-auto scroll-hide space-y-stack-sm py-stack-sm">
        <AnimatePresence mode="popLayout">
          {items.length === 0 ? (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center py-stack-lg text-on-surface-variant/50">
              <span className="material-symbols-outlined text-[100px] mb-stack-sm">shopping_basket</span>
              <p className="font-label-lg text-label-lg text-on-surface-variant/60">Select delicious items to start</p>
            </motion.div>
          ) : (
            items.map((item, index) => {
              const extrasPrice = (item.extras || []).reduce((sum, e) => sum + (e.price || 0), 0);
              const totalPrice = (item.basePrice + extrasPrice) * item.quantity;
              return (
                <motion.div layout key={`${item.id}-${item.extras?.map(e=>e.name).join(",") || index}`}
                  initial={{ opacity: 0, x: 30, scale: 0.95 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, x: 30, scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className="flex items-center gap-stack-sm p-stack-sm bg-surface-variant/30 rounded-xl border border-outline-variant/10 group hover:bg-surface-variant/50 transition-colors">
                  <div className="flex-1 min-w-0">
                    <p className="font-label-lg text-label-lg text-on-surface truncate">{item.name}</p>
                    {item.extras?.length > 0 && <p className="text-[12px] text-on-surface-variant truncate">+{item.extras.map((e) => e.name).join(", ")}</p>}
                    <p className="text-secondary font-bold text-[14px] mt-0.5">{totalPrice} DA</p>
                  </div>
                  <div className="flex items-center gap-unit flex-shrink-0">
                    <span className="font-label-lg bg-secondary-container/80 text-on-secondary-container px-2.5 py-0.5 rounded-full text-[13px] shadow-sm">x{item.quantity}</span>
                    <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.8 }} onClick={() => removeFromCart(index)}
                      className="w-7 h-7 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-error/10 transition-all">
                      <span className="material-symbols-outlined text-[16px] text-on-surface-variant hover:text-error">close</span>
                    </motion.button>
                  </div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>

      <div className="mt-auto pt-stack-md border-t border-outline-variant/20">
        <div className="flex justify-between mb-unit">
          <span className="font-body-md text-body-md text-on-surface-variant">Subtotal</span>
          <span className="font-label-lg text-label-lg text-on-surface">{subtotal} DA</span>
        </div>
        <div className="flex justify-between mb-stack-md">
          <span className="font-headline-md text-headline-md text-on-surface">Total</span>
          <span className="font-headline-md text-headline-md text-primary">{subtotal} DA</span>
        </div>
        <motion.button whileHover={count > 0 ? { scale: 1.02 } : {}} whileTap={count > 0 ? { scale: 0.98 } : {}} onClick={handleContinue} disabled={count === 0}
          className={`w-full h-[64px] rounded-xl font-headline-md shadow-lg flex items-center justify-center gap-stack-sm transition-all duration-300 ${
            count > 0 ? "bg-secondary-container text-on-secondary-container hover:shadow-glow-secondary active:scale-95" : "bg-surface-container-high text-on-surface-variant opacity-50 cursor-not-allowed"
          }`}>
          Continue <span className="material-symbols-outlined">arrow_forward</span>
        </motion.button>
      </div>
    </aside>
  );
};

export default OrderPanel;
