import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import TopBar from "../components/layout/TopBar";
import useCartStore from "../store/cartStore";

const steps = [{ id: 1, label: "Details" }, { id: 2, label: "Payment" }, { id: 3, label: "Review" }];

const Checkout = () => {
  const navigate = useNavigate();
  const { items, getSubtotal } = useCartStore();
  const [form, setForm] = useState({ name: "", phone: "", address: "", notes: "", paymentMethod: "card" });
  const subtotal = getSubtotal();
  const deliveryFee = 250;
  const total = subtotal + deliveryFee;

  const handleSubmit = (e) => { e.preventDefault(); navigate("/order-confirmed"); };
  const updateForm = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const payments = [
    { id: "card", label: "Credit / Debit Card", icon: "credit_card" },
    { id: "cash", label: "Cash on Delivery", icon: "payments" },
    { id: "baridi", label: "Baridi Mobile", icon: "smartphone" },
  ];

  return (
    <div className="bg-background text-on-background min-h-screen">
      <TopBar title="Checkout" />

      <main className="pt-touch-target-min pb-32 max-w-5xl mx-auto px-4 md:px-container-padding">
        <div className="pt-stack-md mb-stack-lg">
          <h1 className="font-display-lg text-headline-lg md:text-display-md text-primary">Checkout</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">Complete your order</p>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center gap-0 mb-stack-lg">
          {steps.map((s, i) => (
            <div key={s.id} className="flex items-center flex-1">
              <div className="flex items-center gap-stack-sm">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center font-label-lg text-label-lg transition-all duration-300 ${
                  true ? "bg-secondary-container text-on-secondary-container shadow-elevation-2" : "bg-surface-container-high text-on-surface-variant/50"
                }`}>
                  <span className="material-symbols-outlined text-[18px]">check</span>
                </div>
                <span className={`font-label-lg text-label-lg hidden sm:inline transition-colors ${true ? "text-on-surface" : "text-on-surface-variant/50"}`}>{s.label}</span>
              </div>
              {i < steps.length - 1 && <div className="flex-1 h-0.5 mx-3 rounded-full bg-secondary-container/40 transition-all duration-500" />}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-stack-lg">
            <div className="lg:col-span-3 space-y-stack-md">
              {/* Contact */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="card-base border border-outline-variant/10">
                <h3 className="font-headline-md text-headline-md text-on-surface mb-stack-md flex items-center gap-stack-sm">
                  <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-label-lg text-label-lg">1</span>
                  Contact Information
                </h3>
                <div className="space-y-stack-sm">
                  <input type="text" value={form.name} onChange={(e) => updateForm("name", e.target.value)} placeholder="Ahmed Ben Ali" className="input-field" required />
                  <input type="tel" value={form.phone} onChange={(e) => updateForm("phone", e.target.value)} placeholder="+213 5XX XX XX XX" className="input-field" required />
                </div>
              </motion.div>

              {/* Address */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="card-base border border-outline-variant/10">
                <h3 className="font-headline-md text-headline-md text-on-surface mb-stack-md flex items-center gap-stack-sm">
                  <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-label-lg text-label-lg">2</span>
                  Delivery Address
                </h3>
                <textarea value={form.address} onChange={(e) => updateForm("address", e.target.value)} placeholder="427 Gourmet Way, Culinary District" rows={3} className="textarea-field" required />
              </motion.div>

              {/* Payment */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="card-base border border-outline-variant/10">
                <h3 className="font-headline-md text-headline-md text-on-surface mb-stack-md flex items-center gap-stack-sm">
                  <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-label-lg text-label-lg">3</span>
                  Payment Method
                </h3>
                <div className="space-y-stack-sm">
                  {payments.map((m) => (
                    <motion.label key={m.id} whileTap={{ scale: 0.99 }}
                      className={`flex items-center gap-stack-md p-stack-md rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                        form.paymentMethod === m.id ? "border-secondary bg-secondary-container/[0.06] shadow-sm" : "border-outline-variant/30 hover:border-outline-variant/60 hover:bg-surface-container-high/50"
                      }`}>
                      <input type="radio" name="payment" value={m.id} checked={form.paymentMethod === m.id} onChange={(e) => updateForm("paymentMethod", e.target.value)} className="hidden" />
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${form.paymentMethod === m.id ? "border-secondary" : "border-outline/50"}`}>
                        {form.paymentMethod === m.id && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-3.5 h-3.5 rounded-full bg-secondary" />}
                      </div>
                      <span className="material-symbols-outlined text-primary">{m.icon}</span>
                      <span className="font-body-md text-body-md text-on-surface">{m.label}</span>
                    </motion.label>
                  ))}
                </div>
              </motion.div>

              {/* Notes */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="card-base border border-outline-variant/10">
                <h3 className="font-headline-md text-headline-md text-on-surface mb-stack-md">Order Notes <span className="text-on-surface-variant font-body-md font-normal">(optional)</span></h3>
                <textarea value={form.notes} onChange={(e) => updateForm("notes", e.target.value)} placeholder="Any special requests? (e.g., no onions, extra sauce)" rows={2} className="textarea-field" />
              </motion.div>
            </div>

            {/* Right - Summary */}
            <div className="lg:col-span-2">
              <div className="sticky top-24 card-base border border-outline-variant/10">
                <h3 className="font-headline-md text-headline-md text-on-surface mb-stack-md flex items-center gap-stack-sm">
                  <span className="material-symbols-outlined text-secondary">receipt_long</span>
                  Order Summary
                </h3>
                <div className="space-y-stack-sm mb-stack-md max-h-48 overflow-y-auto">
                  {items.map((item, i) => (
                    <div key={i} className="flex justify-between items-center py-2 border-b border-outline-variant/10 last:border-0">
                      <div className="flex items-center gap-unit">
                        <span className="bg-surface-container text-primary w-6 h-6 rounded-md flex items-center justify-center font-bold text-[12px]">{item.quantity}</span>
                        <span className="font-label-lg text-label-lg text-on-surface">{item.name}</span>
                      </div>
                      <span className="font-label-lg text-label-lg text-on-surface font-bold">{((item.basePrice + (item.extras || []).reduce((s, e) => s + (e.price || 0), 0)) * item.quantity).toLocaleString()} DA</span>
                    </div>
                  ))}
                </div>
                <div className="space-y-unit">
                  <div className="flex justify-between font-body-md"><span className="text-on-surface-variant">Subtotal</span><span className="text-on-surface font-bold">{subtotal.toLocaleString()} DA</span></div>
                  <div className="flex justify-between font-body-md"><span className="text-on-surface-variant">Delivery Fee</span><span className="text-on-surface font-bold">+{deliveryFee} DA</span></div>
                  <div className="divider-accent" />
                  <div className="flex justify-between"><span className="font-headline-md text-headline-md text-on-surface">Total</span><span className="font-headline-md text-headline-md text-primary">{total.toLocaleString()} DA</span></div>
                </div>
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }} type="submit" className="w-full h-touch-target-min mt-stack-md btn-primary justify-center">
                  Place Order <span className="material-symbols-outlined">check_circle</span>
                </motion.button>
                <p className="text-center text-[12px] text-on-surface-variant/50 mt-stack-sm">By placing this order, you agree to our Terms of Service</p>
              </div>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
};

export default Checkout;
