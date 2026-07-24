import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const statusMessages = [
  "Your burger is being grilled...",
  "Chef is adding the secret sauce...",
  "Fries are crisping up perfectly...",
  "Double-checking your toppings...",
  "Wait until you smell this bun...",
];

const timelineSteps = [
  { label: "Order Confirmed", time: "12:30 PM", done: true, icon: "check" },
  { label: "Preparing", time: "12:35 PM", done: true, icon: "check" },
  { label: "Cooking", time: "Chef is grilling your beef", done: true, active: true, icon: "restaurant" },
  { label: "Packed", done: false, icon: "inventory_2" },
  { label: "Out for Delivery", done: false, icon: "moped" },
  { label: "Delivered", done: false, icon: "home" },
];

const orderItems = [
  { name: "Le Big Burger", qty: 1, price: "1.800 DA" },
  { name: "Street Tacos (3pc)", qty: 1, price: "1.400 DA" },
  { name: "Cucumber Cooler", qty: 2, price: "1.050 DA" },
];

const DeliveryTracking = () => {
  const navigate = useNavigate();
  const canvasRef = useRef(null);
  const [statusIndex, setStatusIndex] = useState(0);
  const [orderDetailsOpen, setOrderDetailsOpen] = useState(false);
  const [progressOffset, setProgressOffset] = useState(84);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    if (!gl) return;

    const vs = `attribute vec2 a_position;varying vec2 v_texCoord;void main(){v_texCoord=a_position*0.5+0.5;gl_Position=vec4(a_position,0.0,1.0);}`;
    const fs = `precision highp float;uniform float u_time;uniform vec2 u_resolution;varying vec2 v_texCoord;void main(){vec2 uv=gl_FragCoord.xy/u_resolution.xy;vec3 c1=vec3(0.058,0.301,0.180);vec3 c2=vec3(0.078,0.351,0.220);float n=sin(uv.x*2.0+u_time*0.3)*cos(uv.y*2.0-u_time*0.2);n+=sin(uv.y*4.0+u_time*0.4)*0.3;vec3 fc=mix(c1,c2,n*0.3+0.5);float d=distance(uv,vec2(0.5));fc*=1.0-d*0.4;gl_FragColor=vec4(fc,1.0);}`;

    const prog = gl.createProgram();
    const vsS = gl.createShader(gl.VERTEX_SHADER); gl.shaderSource(vsS, vs); gl.compileShader(vsS); gl.attachShader(prog, vsS);
    const fsS = gl.createShader(gl.FRAGMENT_SHADER); gl.shaderSource(fsS, fs); gl.compileShader(fsS); gl.attachShader(prog, fsS);
    gl.linkProgram(prog); gl.useProgram(prog);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW);
    const pos = gl.getAttribLocation(prog, "a_position"); gl.enableVertexAttribArray(pos); gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
    const uTime = gl.getUniformLocation(prog, "u_time"); const uRes = gl.getUniformLocation(prog, "u_resolution");
    const sync = () => { const w = canvas.clientWidth||1280, h = canvas.clientHeight||720; if (canvas.width!==w||canvas.height!==h) { canvas.width=w; canvas.height=h; } };
    sync(); if (typeof ResizeObserver!=="undefined") new ResizeObserver(sync).observe(canvas);
    const render = (t) => { sync(); gl.viewport(0,0,canvas.width,canvas.height); if(uTime) gl.uniform1f(uTime, t*0.001); if(uRes) gl.uniform2f(uRes, canvas.width, canvas.height); gl.drawArrays(gl.TRIANGLE_STRIP,0,4); requestAnimationFrame(render); };
    render(0);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setStatusIndex((prev) => (prev + 1) % statusMessages.length), 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setProgressOffset((prev) => Math.max(0, prev - 1)), 2000);
    return () => clearInterval(interval);
  }, []);

  const circumference = 2 * Math.PI * 45;

  return (
    <div className="bg-surface text-on-surface min-h-screen overflow-x-hidden">
      <div className="fixed inset-0 w-full h-full z-0 opacity-30 pointer-events-none"><canvas ref={canvasRef} className="w-full h-full" /></div>

      <div className="relative z-10 min-h-screen flex flex-col">
        <header className="w-full px-4 md:px-container-padding h-touch-target-min flex justify-between items-center bg-surface/30 backdrop-blur-xl sticky top-0 z-50 shadow-elevation-1">
          <button onClick={() => navigate(-1)} className="flex items-center gap-unit text-primary hover:scale-105 active:scale-95 transition-all duration-200">
            <span className="material-symbols-outlined font-bold">arrow_back</span>
            <span className="font-label-lg text-label-lg uppercase tracking-widest hidden sm:inline">Back</span>
          </button>
          <div className="absolute left-1/2 -translate-x-1/2"><h1 className="font-headline-lg text-headline-lg hidden md:block text-primary">Track Your Order</h1></div>
          <div className="flex items-center gap-stack-sm">
            {["language", "help"].map((icon) => (
              <button key={icon} className="material-symbols-outlined text-primary p-2 hover:bg-primary/10 rounded-full transition-colors">{icon}</button>
            ))}
          </div>
        </header>

        <main className="flex-grow px-4 md:px-container-padding py-stack-lg max-w-[1600px] mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-stack-lg">
            {/* Left */}
            <div className="lg:col-span-3 order-2 lg:order-1 space-y-stack-lg">
              <div className="glass-panel p-stack-md rounded-xl shadow-elevation-2">
                <h3 className="font-headline-md text-headline-md text-primary mb-stack-md">Live Progress</h3>
                <div className="relative pl-stack-md border-l-2 border-outline-variant/40 space-y-stack-lg">
                  {timelineSteps.map((step, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
                      className={`relative flex items-start gap-stack-md ${!step.done && !step.active ? "opacity-40" : ""}`}>
                      <motion.div animate={step.active ? { scale: [1, 1.15, 1] } : {}} transition={{ duration: 2, repeat: Infinity }}
                        className={`absolute -left-[33px] flex items-center justify-center shadow-md rounded-full transition-all duration-300 ${
                          step.active ? "bg-secondary-container text-on-secondary-container w-10 h-10 -translate-x-1/4" : step.done ? "bg-secondary-container text-on-secondary-container w-6 h-6" : "bg-surface-container-highest text-on-surface-variant w-6 h-6"
                        }`}>
                        {step.active ? (
                          <span className="material-symbols-outlined text-[18px] animate-pulse-soft" style={{ fontVariationSettings: '"FILL" 1' }}>{step.icon}</span>
                        ) : <span className="material-symbols-outlined text-[14px] font-bold">{step.done ? "check" : step.icon}</span>}
                      </motion.div>
                      <div className={step.active ? "pl-4" : ""}>
                        <p className={`font-label-lg text-label-lg ${step.active ? "font-bold text-on-surface" : step.done ? "text-secondary" : ""}`}>{step.label}</p>
                        {step.time && <p className="text-[12px] opacity-60">{step.time}</p>}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="glass-panel p-stack-md rounded-xl shadow-elevation-1">
                <div className="flex items-center gap-stack-sm mb-stack-sm">
                  <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: '"FILL" 1' }}>info</span>
                  <span className="font-label-lg text-label-lg text-primary uppercase tracking-tighter">Status Update</span>
                </div>
                <AnimatePresence mode="wait">
                  <motion.div key={statusIndex} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: 0.3 }}
                    className="font-body-md text-on-surface-variant italic">&ldquo;{statusMessages[statusIndex]}&rdquo;</motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Center */}
            <div className="lg:col-span-6 flex flex-col gap-stack-lg order-1 lg:order-2">
              <div className="relative flex flex-col items-center justify-center">
                <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" fill="transparent" r="45" stroke="currentColor" strokeWidth="5" className="text-surface-container-highest/50" />
                    <circle cx="50" cy="50" fill="transparent" r="45" stroke="currentColor" strokeDasharray={circumference} strokeDashoffset={progressOffset}
                      strokeLinecap="round" strokeWidth="5" className="text-secondary-container"
                      style={{ transition: "stroke-dashoffset 0.35s ease", transform: "rotate(-90deg)", transformOrigin: "50% 50%" }} />
                  </svg>
                  <div className="glass-panel w-[85%] h-[85%] rounded-full flex flex-col items-center justify-center shadow-elevation-3">
                    <p className="font-label-lg text-label-lg uppercase tracking-widest text-on-surface-variant">Arriving in</p>
                    <p className="font-display-md text-display-md text-primary leading-none my-unit drop-shadow-sm">18:32</p>
                    <p className="font-label-lg text-label-lg text-secondary font-bold">MINUTES</p>
                  </div>
                </div>
              </div>

              <div className="glass-panel overflow-hidden rounded-xl shadow-elevation-2 group">
                <div className="grid md:grid-cols-2">
                  <div className="p-stack-md flex flex-col justify-center">
                    <h2 className="font-headline-lg text-headline-lg text-primary leading-tight mb-unit">Our chef is preparing your order</h2>
                    <p className="font-body-md text-on-surface-variant mb-stack-md">Fresh ingredients, artisanal buns, and Hicham&apos;s secret sauce being layered right now.</p>
                    <div className="flex items-center gap-unit text-secondary font-bold">
                      <span className="material-symbols-outlined">skillet</span>
                      <span>Hand-crafted quality</span>
                    </div>
                  </div>
                  <div className="h-64 md:h-auto relative overflow-hidden">
                    <img alt="Burger Preparation" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ease-out-expo"
                      src="https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&h=400&fit=crop" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  </div>
                </div>
              </div>

              <div className="relative glass-panel h-80 rounded-xl shadow-elevation-2 overflow-hidden">
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCkn---YLnFKhgXTC-uyRLg6giKE9CP268_8xXHSLGgTn8kpbsLKJS9-PQ5p7Oo5RWBTJD6UNi3BwtkLv2CpBHyHLP8JQBprEpC0eE5evsBlcmn-gimi2pcENTvBSzTqGDBRDjI_R0Rbo_cYdTvNcR00i5yrn__EAXqewS5La3EqolJ9wOIX_f8K_-M4C8wSCjBMKdSUvpqrGlBjUqOMS3iWy4jLSSbdG8T7t-4JnahtxFiGrdXe9fD')" }} />
                <div className="absolute inset-0 bg-surface/5 pointer-events-none" />
                <div className="absolute top-4 left-4 glass-panel-dark px-stack-sm py-unit rounded-full flex items-center gap-unit">
                  <span className="w-3 h-3 bg-secondary rounded-full animate-pulse shadow-lg" />
                  <span className="text-white text-label-lg font-bold">Live Tracking Enabled</span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end gap-2">
                  <div className="glass-panel p-stack-sm rounded-xl flex items-center gap-stack-sm shadow-elevation-2 flex-1">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-surface-variant flex-shrink-0">
                      <img alt="Delivery Driver" className="w-full h-full object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBH9g4-ORy4WOz0uPsRp3WSF3uqw8c-Ccizjk2R7XtJZM5k9Rg-uq7RaImBfpZel2PwznsNtmc6Q3eT17Q6mZJE8plYt88ymEpfdFqm4wK00EbsWa-PPTRdMerxUyGfvgD33OUf9beaCGkEr5Rgi0hWdNyOAKCRi9bkVJG787z9qdO-ZTR_21vn_aeVX4et5ICR4eOQ8SojEqaO3X_qLkbijxcotf9kH1Pet6Ulh5DTg7L9bvHD09NS" />
                    </div>
                    <div>
                      <p className="font-label-lg text-label-lg text-primary">Malik S.</p>
                      <div className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px] text-secondary" style={{ fontVariationSettings: '"FILL" 1' }}>star</span>
                        <span className="text-[12px] font-bold text-on-surface-variant">4.9 (2k+ orders)</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-unit flex-shrink-0">
                    <button className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all"><span className="material-symbols-outlined">call</span></button>
                    <button className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all"><span className="material-symbols-outlined">chat_bubble</span></button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right */}
            <div className="lg:col-span-3 flex flex-col gap-stack-lg order-3">
              <div className="glass-panel p-stack-md rounded-xl shadow-elevation-2">
                <div className="flex justify-between items-start mb-stack-sm">
                  <div>
                    <h4 className="font-label-lg text-label-lg text-primary uppercase tracking-widest opacity-60">Order #2584</h4>
                    <h3 className="font-headline-md text-headline-md text-on-surface">Ahmed Ben Ali</h3>
                  </div>
                  <span className="bg-primary/10 text-primary px-stack-sm py-1 rounded-full text-[12px] font-bold">Paid</span>
                </div>
                <div className="flex items-start gap-unit text-on-surface-variant mb-stack-md">
                  <span className="material-symbols-outlined text-secondary">location_on</span>
                  <p className="font-body-md">427 Gourmet Way, Culinary District, Floor 4</p>
                </div>
                <div className="border-t border-outline-variant/20 pt-stack-sm space-y-unit">
                  <div className="flex justify-between font-label-lg text-label-lg"><span className="text-on-surface-variant">Subtotal</span><span className="text-on-surface font-bold">4.250 DA</span></div>
                  <div className="flex justify-between items-center"><span className="font-headline-md text-headline-md text-on-surface">Total</span><span className="text-price-display font-price-display text-primary">4.500 DA</span></div>
                </div>
              </div>

              <div className="glass-panel rounded-xl shadow-elevation-1 overflow-hidden">
                <button onClick={() => setOrderDetailsOpen(!orderDetailsOpen)} className="w-full p-stack-md flex justify-between items-center bg-surface-container-low/50 hover:bg-surface-container-low transition-colors">
                  <span className="font-headline-md text-headline-md text-primary">Order Details</span>
                  <motion.span className="material-symbols-outlined text-primary" animate={{ rotate: orderDetailsOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>expand_more</motion.span>
                </button>
                <AnimatePresence>
                  {orderDetailsOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }} className="overflow-hidden">
                      <div className="px-stack-md pb-stack-md space-y-stack-sm">
                        {orderItems.map((item, i) => (
                          <div key={i} className="flex justify-between items-center py-2 border-b border-outline-variant/20 last:border-0">
                            <div className="flex gap-unit">
                              <span className="bg-surface-container text-primary w-6 h-6 rounded-md flex items-center justify-center font-bold text-[12px]">{item.qty}</span>
                              <span className="font-label-lg text-label-lg">{item.name}</span>
                            </div>
                            <span className="font-label-lg text-label-lg">{item.price}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button className="w-full h-touch-target-min flex items-center justify-center gap-unit border-2 border-primary/20 text-primary rounded-xl font-label-lg text-label-lg hover:bg-primary hover:text-on-primary hover:border-primary active:scale-95 transition-all duration-300">
                <span className="material-symbols-outlined">storefront</span> Call Restaurant
              </button>
            </div>
          </div>
        </main>

        <footer className="w-full bg-surface-container-highest/40 backdrop-blur-md px-4 md:px-container-padding py-stack-md flex flex-wrap justify-center gap-stack-lg items-center mt-stack-lg border-t border-outline-variant/10">
          {[{ icon: "verified", text: "Sustainable Packaging Guaranteed" }, { icon: "timer", text: "Estimated Delivery Accuracy 98%" }, { icon: "contactless", text: "Contactless Delivery Enabled" }].map((item, i) => (
            <div key={i} className="flex items-center gap-unit text-on-surface-variant/70">
              <span className="material-symbols-outlined text-[18px] text-primary">{item.icon}</span>
              <span className="font-label-lg text-label-lg text-[14px]">{item.text}</span>
            </div>
          ))}
        </footer>
      </div>
    </div>
  );
};

export default DeliveryTracking;
