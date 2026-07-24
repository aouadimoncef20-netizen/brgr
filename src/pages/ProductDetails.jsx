import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import TopBar from "../components/layout/TopBar";
import QuantitySelector from "../components/ui/QuantitySelector";
import { getProductById } from "../data/products";
import useCartStore from "../store/cartStore";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);
  const addToCart = useCartStore((s) => s.addToCart);

  const [quantity, setQuantity] = useState(1);
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => { setQuantity(1); setSelectedExtras([]); }, [id]);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!product) return <div className="min-h-screen flex items-center justify-center"><p className="font-headline-md">Product not found</p></div>;

  const toggleExtra = (extra) => {
    setSelectedExtras((prev) => {
      const exists = prev.find((e) => e.name === extra.name);
      return exists ? prev.filter((e) => e.name !== extra.name) : [...prev, extra];
    });
  };

  const extrasTotal = selectedExtras.reduce((sum, e) => sum + e.price, 0);
  const totalPrice = (product.price + extrasTotal) * quantity;
  const isDrink = product.customization;

  const handleAddToCart = () => { addToCart(product, quantity, selectedExtras); navigate(-1); };

  return (
    <div className="bg-background text-on-background min-h-screen pb-40">
      <TopBar title="BRGR" scrolled={scrolled} />

      <main className="pt-touch-target-min max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-stack-lg min-h-screen px-4 md:px-container-padding items-start">
        {/* Image Section */}
        <div className="relative w-full h-[280px] md:h-[400px] lg:h-[calc(100vh-180px)] md:sticky md:top-stack-lg flex items-center justify-center overflow-hidden rounded-2xl bg-surface-container-high/30">
          <div className="absolute inset-0 bg-primary-container/[0.03] rounded-2xl" />
          {product.image ? (
            <motion.img initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, ease: "easeOut" }}
              alt={product.name} className="w-full h-full animate-subtle-float z-10 drop-shadow-2xl object-cover will-change-transform" src={product.image} />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="material-symbols-outlined text-[140px] text-primary/15">{product.icon || "restaurant"}</span>
            </div>
          )}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, type: "spring", stiffness: 300 }} className="absolute top-6 right-6 price-badge z-20">
            <span className="font-price-display text-price-display text-secondary leading-none">{product.price} DA</span>
            <span className="font-label-lg text-label-lg text-on-surface-variant mt-1">{isDrink ? "Artisan Beverage" : product.category === "packs" ? "Value Pack" : "Signature"}</span>
          </motion.div>
          {product.tag && (
            <div className="absolute top-6 left-6 z-20">
              <span className={`px-3 py-1.5 rounded-full font-label-lg text-[13px] shadow-elevation-2 backdrop-blur-sm ${product.tagColor === "bg-primary" ? "bg-primary/90 text-white" : "bg-secondary-container/90 text-on-secondary-container"}`}>{product.tag}</span>
            </div>
          )}
        </div>

        {/* Details Content */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex flex-col gap-stack-lg pt-stack-md">
          {/* Header */}
          <section className="flex flex-col gap-unit">
            <div className="flex justify-between items-end flex-wrap gap-stack-sm">
              <div>
                <h1 className="font-display-lg text-headline-lg md:text-display-md text-primary">{product.name}</h1>
                {product.calories && (
                  <div className="flex items-center gap-unit mt-2">
                    <span className="material-symbols-outlined text-secondary text-[20px]">local_fire_department</span>
                    <span className="font-label-lg text-label-lg text-on-surface-variant">{product.calories} Calories</span>
                  </div>
                )}
              </div>
            </div>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl leading-relaxed">{product.description}</p>
          </section>

          {/* Ingredients */}
          {product.ingredients && (
            <section className="flex flex-col gap-stack-md">
              <h3 className="font-headline-md text-headline-md text-on-surface">Ingredients</h3>
              <div className="flex flex-wrap gap-stack-sm">
                {product.ingredients.map((ing, i) => (
                  <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 + i * 0.06 }} whileHover={{ scale: 1.06, y: -2 }}
                    className="flex items-center gap-unit bg-surface-container-high px-stack-md py-stack-sm rounded-full border border-outline-variant/40 hover:border-primary/30 hover:shadow-sm transition-all duration-200">
                    <span className="material-symbols-outlined text-primary text-[20px]">{ing.icon}</span>
                    <span className="font-label-lg text-label-lg text-on-surface">{ing.name}</span>
                  </motion.div>
                ))}
              </div>
            </section>
          )}

          {/* Quantity */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-stack-md">
            <div className="flex flex-col gap-unit">
              <label className="font-label-lg text-label-lg text-on-surface-variant">Quantity</label>
              <QuantitySelector quantity={quantity} onIncrease={() => setQuantity((q) => q + 1)} onDecrease={() => setQuantity((q) => Math.max(1, q - 1))} />
            </div>
          </section>

          {/* Extra Toppings */}
          {product.extras?.length > 0 && (
            <section className="flex flex-col gap-stack-md">
              <h3 className="font-headline-md text-headline-md text-on-surface">{isDrink ? "Add Extra" : "Extra Toppings"}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-stack-sm">
                {product.extras.map((extra, i) => {
                  const isSelected = selectedExtras.find((e) => e.name === extra.name);
                  return (
                    <motion.label key={i} whileTap={{ scale: 0.98 }}
                      className={`relative flex items-center justify-between p-stack-md rounded-xl border-2 cursor-pointer hover:bg-surface-container-high transition-all group overflow-hidden ${isSelected ? "border-secondary bg-secondary-container/[0.08]" : "border-outline-variant/30 hover:border-outline-variant"}`}>
                      <input type="checkbox" className="peer hidden" checked={!!isSelected} onChange={() => toggleExtra(extra)} />
                      <div className="flex items-center gap-stack-md z-10">
                        <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all duration-200 ${isSelected ? "bg-secondary border-secondary shadow-sm" : "border-outline/50"}`}>
                          {isSelected && <span className="material-symbols-outlined text-white text-[14px] font-bold">check</span>}
                        </div>
                        <span className="font-body-md text-body-md text-on-surface">{extra.name}</span>
                      </div>
                      <span className="font-label-lg text-label-lg text-secondary z-10 font-bold">+{extra.price} DA</span>
                      <div className={`absolute inset-0 bg-secondary-container/5 transition-opacity duration-300 ${isSelected ? "opacity-100" : "opacity-0"}`} />
                    </motion.label>
                  );
                })}
              </div>
            </section>
          )}

          {/* Drinks Customization */}
          {isDrink && product.customization && (
            <>
              {product.customization.iceLevel && (
                <section className="flex flex-col gap-stack-md">
                  <h3 className="font-headline-md text-headline-md text-on-surface">Ice Level</h3>
                  <div className="grid grid-cols-2 gap-unit">
                    {product.customization.iceLevel.map((level) => (
                      <button key={level} className={`h-touch-target-min rounded-full font-label-lg transition-all duration-200 active:scale-95 ${level === "Normal" ? "bg-secondary-container text-on-secondary-container shadow-elevation-2" : "border-2 border-outline-variant/40 text-on-surface-variant hover:border-secondary/30 hover:bg-surface-container-high"}`}>{level}</button>
                    ))}
                  </div>
                </section>
              )}
              {product.customization.sweetness && (
                <section className="flex flex-col gap-stack-md">
                  <h3 className="font-headline-md text-headline-md text-on-surface">Sweetness</h3>
                  <div className="flex items-center justify-between bg-surface-container px-stack-md h-touch-target-min rounded-full border-2 border-outline-variant/30 max-w-[220px] shadow-sm">
                    <motion.button whileTap={{ scale: 0.8 }} className="w-10 h-10 rounded-full flex items-center justify-center text-secondary hover:bg-surface-variant transition-colors"><span className="material-symbols-outlined">remove</span></motion.button>
                    <span className="font-price-display text-[22px] text-on-surface font-bold">100%</span>
                    <motion.button whileTap={{ scale: 0.8 }} className="w-10 h-10 rounded-full flex items-center justify-center text-secondary hover:bg-surface-variant transition-colors"><span className="material-symbols-outlined">add</span></motion.button>
                  </div>
                </section>
              )}
              {product.customization.nutrition && (
                <section className="p-stack-md rounded-xl border-2 border-dashed border-outline-variant/30 bg-surface-container-low/50">
                  <h3 className="font-label-lg text-label-lg text-on-surface-variant mb-stack-sm uppercase tracking-wider">NUTRITION FACTS</h3>
                  <div className="flex justify-between text-on-surface font-label-lg"><span>Calories</span><span className="font-bold">{product.customization.nutrition.calories} kcal</span></div>
                  <div className="w-full h-px bg-gradient-to-r from-outline-variant/50 via-outline-variant to-outline-variant/50 my-2" />
                  <div className="flex justify-between text-on-surface font-label-lg"><span>Sugar</span><span className="font-bold">{product.customization.nutrition.sugar}</span></div>
                </section>
              )}
            </>
          )}

          {/* Complete Your Meal */}
          <section className="flex flex-col gap-stack-md">
            <h3 className="font-headline-md text-headline-md text-on-surface">Complete Your Meal</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-stack-md">
              {[
                { name: "Add Large Fries", price: "+250 DA", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDhBsK71oBKslyU1xRbWd_RyZiSrxQ4-0s_QY1Mwf0UpawuTkn3nPjV-xdKaeJInQiyAr2v5UIP4M1qCIP0iIpkoZ-KppIPRoc9pZlkbkM-3Rn3d2Lc1YKkSKynTrLK5kZZRJE4wxRkBAxSj1GhJ7D7Zg8bZJ8lSKvpv79nju38bqGmAwX8cK1QHmxk2n9f233vl5KRkCK1h7jmi0s3IowQS5JFx--LpZoh2n0uB0Mry4k2Cg2ZP6t2" },
                { name: "Add Cold Drink", price: "+150 DA", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDpz9qqNtkj9YwSRLQZDAtzMIOy7KpX3pm37PdYZ9cLN-Czcp849NYPJ_7ugPPghtwJIzGOqRlLRhp_1GbTgbO9jOZqUDdpBRFC2gVLbMIDYJRqcJ8ls-9n0JWD74qsptmkoWkaAYtoNKTxBQWZocwSkOze9lCbgq07mOvRt0KZH4rR1Byk4Deajf8AnQWh-U6-uhUY8fDuFBdmv8QzsMO-3tseU04LcDptMMfCuoaTiGr7tnf9H3or" },
              ].map((side, i) => (
                <motion.div key={i} whileHover={{ y: -4, boxShadow: "0 8px 25px rgba(0,0,0,0.1)" }}
                  className="relative group bg-surface border-2 border-outline-variant/20 rounded-xl p-stack-sm flex flex-col gap-unit hover:border-secondary-container/30 transition-all duration-300 cursor-pointer overflow-hidden">
                  <div className="w-full h-32 rounded-lg overflow-hidden relative">
                    <img alt={side.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out-expo" src={side.img} loading="lazy" />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
                    <div className="absolute top-2 right-2 glass-panel w-8 h-8 rounded-full flex items-center justify-center shadow-md">
                      <span className="material-symbols-outlined text-[18px] text-primary">add</span>
                    </div>
                  </div>
                  <div className="px-unit">
                    <p className="font-label-lg text-label-lg text-on-surface">{side.name}</p>
                    <p className="font-body-md text-body-md text-secondary font-bold">{side.price}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </motion.div>
      </main>

      {/* Sticky Bottom Bar */}
      <motion.div initial={{ y: 100 }} animate={{ y: 0 }}
        className="fixed bottom-0 left-0 w-full z-[60] glass-panel border-t border-outline-variant/20 px-4 md:px-container-padding py-3 md:py-stack-md flex flex-row justify-between items-center gap-stack-md shadow-elevation-4">
        <div className="hidden md:flex flex-col">
          <span className="font-label-lg text-label-lg text-on-surface-variant">Order Total</span>
          <span className="font-display-md text-headline-lg text-secondary font-bold">{totalPrice} DA</span>
        </div>
        <div className="flex items-center gap-stack-md w-full md:w-auto">
          <div className="flex md:hidden flex-col">
            <span className="text-[11px] text-on-surface-variant leading-tight">Total</span>
            <span className="font-headline-md text-[18px] text-secondary font-bold leading-tight">{totalPrice} DA</span>
          </div>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }} onClick={handleAddToCart}
            className="flex-1 md:flex-none md:px-stack-lg h-touch-target-min bg-secondary-container text-on-secondary-container font-headline-md text-headline-md rounded-full shadow-lg hover:shadow-glow-secondary transition-all flex items-center justify-center gap-stack-md">
            <span>Add to Order</span>
            <span className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 1' }}>shopping_bag</span>
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default ProductDetails;
