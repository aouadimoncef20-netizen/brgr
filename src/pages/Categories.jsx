import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import TopBar from "../components/layout/TopBar";
import CategoryCard from "../components/cards/CategoryCard";
import ProductCard from "../components/cards/ProductCard";
import OrderPanel from "../components/layout/OrderPanel";
import SectionTitle from "../components/ui/SectionTitle";
import { categories } from "../data/categories";
import { getProductsByCategory } from "../data/products";
import useCartStore from "../store/cartStore";

const mainCategories = ["burgers", "medcooka", "medcook", "tacos", "tenders", "addons", "extras", "drinks", "solo-packs", "duo-packs", "family-packs"];

const Categories = () => {
  const navigate = useNavigate();
  const addToCart = useCartStore((s) => s.addToCart);
  const itemCount = useCartStore((s) => s.getItemCount());
  const [scrolled, setScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState("burgers");
  const mainRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || mainRef.current?.scrollTop || 0;
      setScrolled(scrollY > 60);
      for (let i = mainCategories.length - 1; i >= 0; i--) {
        const el = document.getElementById(`section-${mainCategories[i]}`);
        if (el) { const rect = el.getBoundingClientRect(); if (rect.top <= 200) { setActiveCategory(mainCategories[i]); break; } }
      }
    };
    const container = mainRef.current;
    if (container) { container.addEventListener("scroll", handleScroll); return () => container.removeEventListener("scroll", handleScroll); }
  }, []);

  const handleCategoryClick = useCallback((id) => { const el = document.getElementById(`section-${id}`); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }, []);
  const handleProductClick = useCallback((product) => navigate(`/product/${product.id}`), [navigate]);
  const handleQuickAdd = useCallback((product) => addToCart(product, 1, []), [addToCart]);

  return (
    <div className="bg-background text-on-background min-h-screen">
      <TopBar showBack={false} scrolled={scrolled} />

      {/* Desktop cart badge */}
      {itemCount > 0 && (
        <div className="hidden lg:block fixed top-3 right-[420px] z-[60]">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="bg-error text-on-error text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-lg">{itemCount}</motion.div>
        </div>
      )}

      {/* Mobile cart FAB */}
      {itemCount > 0 && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileTap={{ scale: 0.85 }}
          onClick={() => navigate("/cart")}
          className="lg:hidden fixed bottom-6 right-4 z-[60] w-14 h-14 rounded-full bg-primary text-white shadow-elevation-3 flex items-center justify-center active:scale-90 transition-all"
        >
          <span className="material-symbols-outlined text-[24px]">shopping_bag</span>
          <span className="absolute -top-1 -right-1 bg-error text-on-error text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-lg">
            {itemCount > 9 ? "9+" : itemCount}
          </span>
        </motion.button>
      )}

      <div ref={mainRef} className="pt-touch-target-min lg:pr-[400px] h-screen overflow-y-auto scroll-hide">
        <div className="px-4 md:px-container-padding pt-stack-md pb-stack-lg">
          {/* Hero */}
          <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-stack-lg relative rounded-2xl overflow-hidden h-[180px] md:h-[300px] lg:h-[340px] group shadow-elevation-2">
            <img alt="Hero Burger" className="w-full h-full object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-105"
              src="https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=1400&h=600&fit=crop" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-stack-md z-10">
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="font-display-lg text-display-lg text-white mb-unit drop-shadow-xl">Crafted for Cravings</motion.h1>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="font-body-lg text-body-lg text-white/80 max-w-xl">Experience our signature gourmet selection made with premium ingredients.</motion.p>
            </div>
          </motion.section>

          {/* Categories Bento Grid */}
          <SectionTitle title="Categories" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-gutter mb-stack-lg">
            {categories.map((cat, i) => <CategoryCard key={cat.id} category={cat} onClick={handleCategoryClick} index={i} />)}
          </div>

          {/* Product Sections */}
          {mainCategories.map((catId) => {
            const cat = categories.find((c) => c.id === catId);
            const catProducts = getProductsByCategory(catId);
            if (!cat || catProducts.length === 0) return null;

            // Group by sizeLabel if present (e.g. Medium/Large for Medcooka, Tacos)
            const sizes = [...new Set(catProducts.map((p) => p.sizeLabel).filter(Boolean))];
            const hasSizes = sizes.length > 0;

            return (
              <div key={catId} id={`section-${catId}`}>
                {!hasSizes && (
                  <>
                    <SectionTitle title={cat.name} action={{ label: "View All", onClick: () => {} }} />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter mb-stack-lg">
                      {catProducts.map((product, i) => <ProductCard key={product.id} product={product} onClick={handleProductClick} onAddToCart={handleQuickAdd} index={i} />)}
                    </div>
                  </>
                )}
                {hasSizes && sizes.map((size) => {
                  const filtered = catProducts.filter((p) => p.sizeLabel === size);
                  return (
                    <div key={size} className="mb-stack-lg">
                      <SectionTitle title={`${cat.name} — ${size}`} />
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
                        {filtered.map((product, i) => <ProductCard key={product.id} product={product} onClick={handleProductClick} onAddToCart={handleQuickAdd} index={i} />)}
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <footer className="border-t border-outline-variant/10 pt-stack-lg px-4 md:px-container-padding relative overflow-hidden">
          <div className="absolute -bottom-10 -left-10 font-display-lg text-[120px] text-primary/5 select-none pointer-events-none leading-none">BRGR</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-stack-lg mb-stack-lg relative z-10">
            <div className="space-y-stack-sm">
              <h3 className="font-headline-md text-headline-md text-primary">About BRGR</h3>
              <p className="text-on-surface-variant text-[14px] max-w-[280px] leading-relaxed">Crafting premium gourmet experiences since 2015.</p>
              <div className="flex gap-stack-sm pt-unit">
                {["public", "thumb_up", "camera"].map((icon) => (
                  <motion.button key={icon} whileHover={{ scale: 1.15, backgroundColor: "rgba(0,53,28,0.08)" }} whileTap={{ scale: 0.9 }} className="w-10 h-10 rounded-full flex items-center justify-center text-primary hover:text-secondary-container transition-colors">
                    <span className="material-symbols-outlined">{icon}</span>
                  </motion.button>
                ))}
              </div>
            </div>
            <div className="space-y-stack-sm">
              <h3 className="font-headline-md text-headline-md text-primary">Quick Links</h3>
              <ul className="space-y-unit text-on-surface font-label-lg">
                {["Our Story", "Nutritional Info", "Store Locator", "Gift Cards"].map((link) => (
                  <li key={link} className="hover:text-secondary-container cursor-pointer transition-colors duration-200 hover:translate-x-1">{link}</li>
                ))}
              </ul>
            </div>
            <div className="space-y-stack-sm">
              <h3 className="font-headline-md text-headline-md text-primary">Support</h3>
              <div className="flex items-center gap-unit text-on-surface-variant"><span className="material-symbols-outlined text-primary">verified</span><span className="font-label-lg">Certified Fresh Daily</span></div>
              <div className="flex items-center gap-unit text-on-surface-variant"><span className="material-symbols-outlined text-primary">contactless</span><span className="font-label-lg">Contactless Payment Ready</span></div>
              <div className="pt-stack-sm"><button className="btn-secondary text-[16px]">Contact Us</button></div>
            </div>
          </div>
          <div className="border-t border-outline-variant/10 py-stack-md flex flex-col md:flex-row justify-between items-center gap-stack-sm relative z-10">
            <div className="text-[12px] text-on-surface-variant/60">© 2024 BRGR Premium Kiosk. All rights reserved.</div>
            <div className="flex gap-stack-md text-[12px] font-label-lg text-on-surface-variant">
              {["Privacy Policy", "Terms of Service", "Allergy Information"].map((link) => (
                <span key={link} className="hover:text-primary cursor-pointer transition-colors">{link}</span>
              ))}
            </div>
          </div>
        </footer>
      </div>

      {/* Order Panel - Desktop only */}
      <div className="hidden lg:block"><OrderPanel /></div>

      {/* Quick Category Switcher - Desktop only */}
      <div className="hidden lg:flex fixed left-0 bottom-0 top-touch-target-min w-[56px] flex-col items-center justify-center z-40">
        <div className="bg-surface/50 backdrop-blur-md border border-outline-variant/10 rounded-r-xl py-stack-md px-2 flex flex-col items-center gap-stack-md shadow-elevation-2">
          {categories.slice(0, 8).map((cat) => (
            <motion.button key={cat.id} whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }} onClick={() => handleCategoryClick(cat.id)}
              className={`w-10 h-10 flex items-center justify-center rounded-xl cursor-pointer transition-all duration-300 ${
                activeCategory === cat.id ? "bg-secondary-container text-on-secondary-container shadow-elevation-2 scale-110" : "text-on-surface-variant/60 hover:text-on-surface-variant hover:bg-surface-variant/50"
              }`} title={cat.name}>
              <span className="material-symbols-outlined text-[22px]">{cat.icon}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;
