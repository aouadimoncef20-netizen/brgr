import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import TopBar from "../components/layout/TopBar";
import useCartStore from "../store/cartStore";

const Cart = () => {
  const navigate = useNavigate();
  const { items, removeFromCart, increaseQuantity, decreaseQuantity, getSubtotal } = useCartStore();
  const subtotal = getSubtotal();

  return (
    <div className="bg-background text-on-background min-h-screen">
      <TopBar title="Your Order" />

      <main className="pt-touch-target-min pb-32 max-w-4xl mx-auto px-4 md:px-container-padding">
        <div className="pt-stack-md mb-stack-lg">
          <h1 className="font-display-lg text-headline-lg md:text-display-md text-primary">Your Order</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            {items.length === 0 ? "Your cart is empty" : `${items.reduce((s, i) => s + i.quantity, 0)} item(s) in your cart`}
          </p>
        </div>

        <AnimatePresence mode="wait">
          {items.length === 0 && (
            <motion.div key="empty" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center justify-center py-stack-lg text-on-surface-variant/50">
              <span className="material-symbols-outlined text-[140px] mb-stack-md text-on-surface-variant/20">shopping_basket</span>
              <p className="font-headline-md text-headline-md text-on-surface-variant/70 mb-unit">Your cart is empty</p>
              <p className="font-body-md text-body-md text-on-surface-variant/50 mb-stack-lg">Select delicious items to start</p>
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.95 }} onClick={() => navigate("/categories")} className="btn-primary">Browse Menu</motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="popLayout">
          <div className="space-y-stack-md">
            {items.map((item, index) => {
              const extrasPrice = (item.extras || []).reduce((sum, e) => sum + (e.price || 0), 0);
              const itemTotal = (item.basePrice + extrasPrice) * item.quantity;
              return (
                <motion.div layout key={`${item.id}-${item.extras?.map((e) => e.name).join(",") || index}`}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, x: 100, scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }} className="card-base flex items-center gap-stack-md border border-outline-variant/10">
                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-surface-container flex-shrink-0 shadow-sm">
                    {item.image ? <img src={item.image} alt={item.name} className="w-full h-full object-cover" /> : (
                      <div className="w-full h-full flex items-center justify-center"><span className="material-symbols-outlined text-[32px] text-primary/20">{item.icon || "restaurant"}</span></div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-headline-md text-headline-md text-on-surface truncate">{item.name}</h3>
                    {item.extras?.length > 0 && <p className="text-[14px] text-on-surface-variant truncate">+{item.extras.map((e) => e.name).join(", ")}</p>}
                    <div className="flex items-center gap-stack-sm mt-2">
                      <div className="flex items-center bg-surface border-2 border-outline-variant/20 rounded-full shadow-sm">
                        <motion.button whileTap={{ scale: 0.8 }} onClick={() => decreaseQuantity(index)} className="w-8 h-8 flex items-center justify-center text-primary hover:bg-surface-variant rounded-full transition-colors">
                          <span className="material-symbols-outlined text-[18px]">remove</span>
                        </motion.button>
                        <span className="w-8 text-center font-label-lg text-on-surface">{item.quantity}</span>
                        <motion.button whileTap={{ scale: 0.8 }} onClick={() => increaseQuantity(index)} className="w-8 h-8 flex items-center justify-center text-primary hover:bg-surface-variant rounded-full transition-colors">
                          <span className="material-symbols-outlined text-[18px]">add</span>
                        </motion.button>
                      </div>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="font-price-display text-price-display text-primary leading-none">{itemTotal} DA</div>
                    <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.85 }} onClick={() => removeFromCart(index)} className="mt-2 text-on-surface-variant/40 hover:text-error transition-colors inline-flex items-center gap-1">
                      <span className="material-symbols-outlined text-[18px]">delete_outline</span>
                      <span className="text-[12px] font-label-lg">Remove</span>
                    </motion.button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </AnimatePresence>

        {items.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="mt-stack-lg card-base border border-outline-variant/10">
              <div className="space-y-unit">
                <div className="flex justify-between font-body-md"><span className="text-on-surface-variant">Subtotal</span><span className="text-on-surface font-bold">{subtotal} DA</span></div>
                <div className="flex justify-between font-body-md"><span className="text-on-surface-variant">Service</span><span className="text-on-surface font-bold">—</span></div>
                <div className="divider-accent" />
                <div className="flex justify-between"><span className="font-headline-md text-headline-md text-on-surface">Total</span><span className="font-headline-md text-headline-md text-primary">{subtotal} DA</span></div>
              </div>
            </div>
            <div className="mt-stack-lg flex flex-col sm:flex-row gap-stack-md">
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }} onClick={() => navigate("/categories")} className="btn-outline flex-1">
                <span className="material-symbols-outlined">add</span> Add More Items
              </motion.button>
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }} onClick={() => navigate("/checkout")} className="btn-primary flex-1">
                Proceed to Checkout <span className="material-symbols-outlined">arrow_forward</span>
              </motion.button>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
};

export default Cart;
