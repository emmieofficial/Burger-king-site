/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  MapPin, 
  Clock, 
  ChevronRight, 
  Menu as MenuIcon, 
  X, 
  Flame, 
  Star,
  Plus,
  Minus
} from 'lucide-react';

// Types
interface MenuItem {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  calories: number;
}

interface CartItem extends MenuItem {
  quantity: number;
}

const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: "Classic King Burger",
    price: 8.99,
    category: "Burgers",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop",
    description: "Flame-grilled beef patty with all the trimmings.",
    calories: 670
  },
  {
    id: 2,
    name: "Bacon Flame Deluxe",
    price: 10.49,
    category: "Burgers",
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=800&auto=format&fit=crop",
    description: "Crispy bacon, molten cheese, and our signature sauce.",
    calories: 890
  },
  {
    id: 3,
    name: "Golden King Fries",
    price: 3.49,
    category: "Sides",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=800&auto=format&fit=crop",
    description: "Crispy, golden, salted to perfection.",
    calories: 320
  },
  {
    id: 4,
    name: "Inferno Wings (6pc)",
    price: 7.99,
    category: "Sides",
    image: "https://images.unsplash.com/photo-1567620832903-9fc6debc068f?q=80&w=800&auto=format&fit=crop",
    description: "Spicy buffalo wings with a cooling ranch dip.",
    calories: 450
  },
  {
    id: 5,
    name: "Royal Chocolate Shake",
    price: 4.99,
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=800&auto=format&fit=crop",
    description: "Thick, creamy, and decadent.",
    calories: 520
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(i => {
      if (i.id === id) {
        const newQty = Math.max(1, i.quantity + delta);
        return { ...i, quantity: newQty };
      }
      return i;
    }));
  };

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const categories = ["All", ...Array.from(new Set(MENU_ITEMS.map(i => i.category)))];
  const filteredItems = activeCategory === "All" 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(i => i.category === activeCategory);

  // Mock Countdown Timer for Flash Deal
  const [timeLeft, setTimeLeft] = useState(3600); // 1 hour in seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Mock Location
  const [locationStatus, setLocationStatus] = useState<'idle' | 'detecting' | 'found'>('idle');
  const [nearestStore, setNearestStore] = useState('FlameGrill Houston Central');

  const detectLocation = () => {
    setLocationStatus('detecting');
    setTimeout(() => {
      setLocationStatus('found');
    }, 1500);
  };

  return (
    <div className="min-h-screen border-[16px] border-brand-red relative">
      <div className="dot-overlay" />
      
      {/* Navigation */}
      <nav 
        id="navbar"
        className={`fixed top-4 left-4 right-4 z-50 transition-all duration-300 ${
          scrolled ? 'bg-brand-bg py-3 shadow-[8px_8px_0px_0px_#2B2725] border-4 border-brand-dark' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <a href="#" className="flex items-center gap-2 group">
              <span className="font-display text-3xl font-black tracking-tighter text-brand-dark uppercase">
                BURGER<span className="text-brand-red">KING</span>
              </span>
            </a>
            
            <div className="hidden md:flex items-center gap-8">
              {['Menu', 'Offers', 'Delivery', 'Locations'].map(link => (
                <a 
                  key={link} 
                  href={`#${link.toLowerCase()}`}
                  className="font-sans text-[10px] font-black uppercase tracking-[0.3em] text-brand-dark hover:text-brand-red transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-brand-dark hover:text-brand-red transition-colors"
            >
              <ShoppingBag className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-red text-white text-[10px] font-black w-4 h-4 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="hidden sm:block bg-brand-dark text-brand-yellow font-sans px-8 py-2 border-l-4 border-brand-yellow font-black uppercase text-[10px] tracking-widest transition-transform hover:scale-105 active:scale-95 select-none">
              Order Online
            </button>
            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(true)}
            >
              <MenuIcon className="w-6 h-6 text-brand-dark" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative pt-48 pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <span className="text-brand-red font-black text-sm uppercase tracking-[0.3em] mb-4 block">EST. 1954 // FLAME PROTOCOL</span>
            <h1 className="font-sans text-[100px] md:text-[140px] leading-[0.8] font-black uppercase tracking-tighter mb-8 italic text-brand-dark">
              FLAME<br /><span className="text-brand-red">GRILLED</span><br /><span className="text-brand-yellow">KING</span>
            </h1>
            <p className="text-xl font-black uppercase leading-tight mb-12 max-w-sm">
              The complete 100% beef blueprint<br />for massive hunger scale.<br />No compromises.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-brand-red text-white font-sans px-10 py-5 font-black uppercase text-xl shadow-[8px_8px_0px_0px_#2B2725] hover:shadow-[12px_12px_0px_0px_#2B2725] transition-all flex items-center gap-4 active:scale-95">
                Eat The King
                <ChevronRight className="w-6 h-6" />
              </button>
              <div className="bg-brand-dark text-brand-yellow p-6 border-l-8 border-brand-yellow">
                <p className="text-xl font-black uppercase leading-none italic">"Want fries?"</p>
                <p className="text-[10px] font-bold uppercase mt-2 tracking-widest opacity-80">Upsell engine active</p>
              </div>
            </div>
            
            <div className="mt-16 flex items-center gap-12 border-t-8 border-brand-dark pt-8">
              <div className="flex flex-col">
                <span className="font-display text-4xl font-black">15M+</span>
                <span className="text-[10px] uppercase font-black text-brand-red tracking-[0.2em]">Deployments</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-4xl font-black">98.2%</span>
                <span className="text-[10px] uppercase font-black text-brand-red tracking-[0.2em]">Flavor Precision</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: 'spring' }}
            className="lg:col-span-6 relative"
          >
            <div className="absolute inset-0 bg-brand-red blur-[120px] opacity-10 rounded-full" />
            <img 
              src="https://images.unsplash.com/photo-1547584370-2cc98b8b8dc8?q=80&w=1000&auto=format&fit=crop" 
              alt="Smoky Burger"
              className="relative z-10 w-full h-auto drop-shadow-[0_45px_45px_rgba(0,0,0,0.4)] select-none grayscale-[0.2] contrast-125"
              referrerPolicy="no-referrer"
            />
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-10 -right-4 z-20 bg-brand-dark text-white p-6 border-l-8 border-brand-red shadow-2xl"
            >
              <div className="text-[10px] uppercase font-black text-brand-red tracking-widest mb-2">Build Status</div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-brand-red rounded-full animate-pulse" />
                <p className="font-sans text-2xl font-black uppercase">LIVE NOW</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Ticker */}
      <div className="bg-brand-dark py-6 overflow-hidden select-none relative z-20 border-y-8 border-brand-red">
        <div className="flex gap-20 whitespace-nowrap animate-marquee">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="flex items-center gap-8 text-brand-bg font-sans text-2xl font-black uppercase italic tracking-[0.2em]">
              #FLAME_GRILLED_BLUEPRINT
              <span className="text-brand-red">//</span>
              #GEMINI_POWERED_TASTE
              <span className="text-brand-yellow font-black">---</span>
            </div>
          ))}
        </div>
      </div>

      {/* Location Banner */}
      <div className="bg-brand-bg border-b-8 border-brand-dark relative z-20 hover:bg-brand-yellow transition-colors cursor-pointer group" onClick={detectLocation}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="text-4xl font-black text-brand-dark opacity-10 uppercase italic">PHASE</div>
            <div>
              <p className="text-[10px] uppercase font-black text-brand-red tracking-[0.3em] leading-none mb-2 underline">03. Location Engine</p>
              <h5 className="font-sans text-3xl font-black text-brand-dark uppercase tracking-tighter leading-none italic">
                {locationStatus === 'idle' && "Find Nearest King"}
                {locationStatus === 'detecting' && "Scanning Coordinates..."}
                {locationStatus === 'found' && nearestStore}
              </h5>
            </div>
          </div>
          <div className="flex items-center gap-6">
             <div className="text-right hidden sm:block">
               <p className="text-[10px] font-black uppercase leading-none opacity-60 italic mb-1">Status: Open until 2AM</p>
               <p className="text-[10px] font-bold uppercase leading-none opacity-40">Precision: 98% Accuracy</p>
             </div>
             <div className="bg-brand-red text-white p-3 skew-x-[-12deg] group-hover:scale-110 transition-transform">
               <ChevronRight className="w-6 h-6 skew-x-[12deg]" />
             </div>
          </div>
        </div>
      </div>

      {/* Offers Section */}
      <section id="offers" className="py-32 bg-brand-bg relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="flex flex-col">
              <span className="text-brand-red font-black text-sm uppercase tracking-[0.3em] mb-2 tracking-widest">Phase 02. Conversion Logic</span>
              <h2 className="font-sans text-6xl md:text-8xl font-black uppercase italic tracking-tighter leading-none text-brand-dark">
                EXCLUSIVE <span className="text-brand-red">DEALS</span>
              </h2>
            </div>
            <button className="font-sans text-sm font-black uppercase tracking-[0.3em] text-brand-red flex items-center gap-3 hover:translate-x-2 transition-transform group">
              View Deployment Dashboard <ChevronRight className="w-5 h-5 group-hover:bg-brand-red group-hover:text-white p-0.5 rounded-sm transition-colors" />
            </button>
          </div>

          <div className="grid md:grid-cols-12 gap-8">
            {/* Featured Offer */}
            <div className="md:col-span-8 bg-white border-4 border-brand-dark shadow-[12px_12px_0px_0px_#2B2725] p-10 relative overflow-hidden group min-h-[450px] flex flex-col justify-between">
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <span className="bg-brand-red text-white text-[10px] font-black uppercase tracking-[0.2em] px-4 py-1 skew-x-[-12deg] inline-block">Flash Protocol</span>
                  <div className="flex items-center gap-3 text-brand-dark font-black text-sm bg-brand-yellow px-4 py-1 border-2 border-brand-dark">
                    <Clock className="w-4 h-4" />
                    {formatTime(timeLeft)}
                  </div>
                </div>
                <h3 className="font-sans text-7xl font-black text-brand-dark uppercase italic leading-[0.85] mb-6 tracking-tighter">
                  ROYAL<br />BUNDLE<br />PACK
                </h3>
                <p className="text-brand-dark/70 max-w-sm font-black uppercase text-sm leading-tight">4 Burgers + 2 Large Fries + 4 Drinks. Optimized for maximum family satisfaction.</p>
              </div>
              
              <div className="relative z-10 flex items-end justify-between mt-12">
                <div>
                  <span className="text-brand-red/30 line-through font-sans text-2xl font-black">$45.99</span>
                  <p className="font-sans text-7xl font-black text-brand-dark tracking-tighter">$29.99</p>
                </div>
                <button className="bg-brand-red text-white font-sans p-6 border-b-8 border-brand-dark font-black uppercase tracking-widest hover:translate-y-1 transition-transform group">
                  <span className="flex items-center gap-2 group-hover:translate-x-1 transition-transform">Deploy Now</span>
                </button>
              </div>
              
              <img 
                src="https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=800&auto=format&fit=crop" 
                className="absolute top-0 right-0 w-1/2 h-full object-cover grayscale opacity-10 group-hover:opacity-20 transition-opacity"
                alt="Bundle Image"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* App Promotion */}
            <div className="md:col-span-4 bg-brand-yellow border-4 border-brand-dark shadow-[12px_12px_0px_0px_#2B2725] p-10 flex flex-col justify-between min-h-[450px]">
               <div>
                  <span className="text-brand-dark font-black text-[10px] uppercase tracking-[0.3em] mb-4 block underline decoration-4 underline-offset-4">Local SEO Perk</span>
                  <h3 className="font-sans text-4xl font-black text-brand-dark uppercase italic leading-none mb-4 tracking-tighter">
                    FREE<br />DELIVERY
                  </h3>
                  <p className="text-brand-dark/60 text-xs font-black uppercase tracking-widest leading-relaxed">System status: All orders $25+ qualify for instant zero-fee shipment.</p>
               </div>
               <div className="relative h-32 my-8 border-y-4 border-brand-dark/10 py-4">
                 <img 
                   src="https://images.unsplash.com/photo-1512152272829-e3139592d56f?q=80&w=600&auto=format&fit=crop" 
                   className="w-full h-full object-contain mix-blend-multiply"
                   alt="Delivery Burger"
                   referrerPolicy="no-referrer"
                 />
               </div>
               <button className="w-full bg-brand-dark text-brand-yellow font-sans py-5 border-l-4 border-brand-yellow font-black uppercase text-sm tracking-widest hover:scale-[1.02] transition-transform">
                 GET THE APP
               </button>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-32 bg-brand-bg relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-20">
             <span className="text-brand-red font-black text-sm uppercase tracking-[0.3em] mb-4">Phase 04. Menu Engine</span>
            <h2 className="font-sans text-7xl md:text-8xl font-black uppercase italic tracking-tighter mb-12 italic text-brand-dark">
              SELECT THE <span className="text-brand-red">ASSET</span>
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`font-sans text-[10px] font-black uppercase tracking-[0.2em] px-8 py-3 transition-all border-4 ${
                    activeCategory === cat 
                      ? 'bg-brand-dark text-brand-yellow border-brand-dark shadow-[4px_4px_0px_0px_#D62300]' 
                      : 'bg-white text-brand-dark border-brand-dark hover:bg-brand-yellow/20'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredItems.map(item => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                key={item.id}
                className="bg-white border-4 border-brand-dark p-6 flex flex-col group hover:shadow-[12px_12px_0px_0px_#2B2725] transition-all"
              >
                <div className="relative aspect-square mb-8 border-4 border-brand-dark overflow-hidden group">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-0 left-0 bg-brand-dark text-white px-4 py-1 text-[10px] font-black uppercase tracking-widest">
                    {item.calories} KCAL
                  </div>
                </div>
                <div className="flex-1 flex flex-col">
                  <h3 className="font-sans text-3xl font-black text-brand-dark leading-[0.9] mb-4 uppercase italic tracking-tighter">{item.name}</h3>
                  <p className="text-[10px] text-brand-dark/50 font-bold uppercase tracking-widest mb-8 line-clamp-2 leading-relaxed">{item.description}</p>
                  
                  <div className="mt-auto flex items-end justify-between border-t-4 border-brand-dark pt-6">
                    <span className="font-sans text-4xl font-black text-brand-dark">${item.price}</span>
                    <button 
                      onClick={() => addToCart(item)}
                      className="bg-brand-red p-4 text-white hover:bg-brand-dark transition-colors shadow-[4px_4px_0px_0px_#2B2725]"
                    >
                      <Plus className="w-8 h-8" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-dark text-brand-bg pt-32 pb-16 relative z-10">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-16 mb-24">
          <div className="md:col-span-5">
             <div className="flex items-center gap-2 mb-10">
              <span className="font-sans text-4xl font-black tracking-tighter text-white uppercase italic">
                BURGER<span className="text-brand-red">KING</span>
              </span>
            </div>
            <p className="text-brand-bg opacity-70 max-w-sm font-black uppercase text-sm leading-tight mb-10 italic">
              Legacy flame protocol since 1954. Optimized for flavor precision at global scale.
            </p>
            <div className="flex gap-4">
              {['FB', 'TW', 'IG', 'TT'].map(social => (
                 <a key={social} href="#" className="w-12 h-12 bg-white text-brand-dark flex items-center justify-center font-sans text-xs font-black hover:bg-brand-red hover:text-white transition-all skew-x-[-12deg]">
                   <span className="skew-x-[12deg]">{social}</span>
                 </a>
              ))}
            </div>
          </div>
          
          <div className="md:col-span-2">
            <h4 className="font-sans text-[10px] font-black uppercase tracking-[0.3em] mb-10 text-brand-yellow underline decoration-2 underline-offset-4">Navigation</h4>
            <ul className="flex flex-col gap-5 text-xs font-black uppercase tracking-widest opacity-80">
              <li><a href="#" className="hover:text-brand-red transition-colors">Find a Node</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Our Kernel</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Integrations</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Contact Devs</a></li>
            </ul>
          </div>

          <div className="md:col-span-2 text-brand-bg">
             <h4 className="font-sans text-[10px] font-black uppercase tracking-[0.3em] mb-10 text-brand-yellow underline decoration-2 underline-offset-4">Security</h4>
             <ul className="flex flex-col gap-5 text-xs font-black uppercase tracking-widest opacity-80">
              <li><a href="#" className="hover:text-brand-red transition-colors">Terms of Ops</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Flavor Privacy</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Nutritional.md</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Support Docs</a></li>
            </ul>
          </div>
          
          <div className="md:col-span-3">
             <div className="bg-brand-red p-8 flex flex-col justify-between h-full border-b-8 border-brand-yellow shadow-2xl">
               <h4 className="font-sans text-2xl font-black text-white uppercase italic leading-none mb-4">JOIN THE<br />PROTOCOL</h4>
               <p className="text-[10px] font-bold uppercase text-brand-bg opacity-70 mb-8 leading-tight">Get the latest firmware updates and secret coupons.</p>
               <div className="flex bg-white/10 p-1">
                 <input className="bg-transparent text-white placeholder-white/30 font-bold uppercase text-[10px] px-3 flex-1 focus:outline-none" placeholder="Email Input" />
                 <button className="bg-brand-yellow text-brand-dark font-black uppercase text-[10px] px-4 py-2">SUBMIT</button>
               </div>
             </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 pt-12 border-t-8 border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
           <div className="flex gap-12 text-[10px] font-black uppercase italic tracking-[0.2em] opacity-40">
              <span>#GEMINI_2.0_PROTOCOL</span>
              <span>#KING_OF_BLUEPRINTS</span>
            </div>
           <div className="flex items-center gap-4">
             <span className="text-[10px] font-black uppercase tracking-widest text-brand-white/30 italic">v2.4.0_Stable_Build</span>
             <div className="bg-brand-red text-white px-8 py-3 font-sans font-black uppercase text-sm skew-x-[-12deg]">
               <span className="skew-x-[12deg]">Launch Dash</span>
             </div>
           </div>
        </div>
      </footer>

      {/* Cart Sidebar Overlay */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-brand-dark/60 backdrop-blur-sm z-[100]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-brand-bg z-[101] shadow-2xl flex flex-col border-l-[16px] border-brand-red"
            >
              <div className="p-10 flex items-center justify-between border-b-8 border-brand-dark">
                <div className="flex items-center gap-4">
                   <ShoppingBag className="w-8 h-8 text-brand-red" />
                   <h2 className="font-sans text-4xl font-black uppercase tracking-tighter italic">BAG ({cartCount})</h2>
                </div>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="bg-brand-dark text-white p-3 skew-x-[-12deg]"
                >
                  <X className="w-6 h-6 skew-x-[12deg]" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-10">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center">
                    <div className="w-32 h-32 bg-brand-dark/5 rounded-full flex items-center justify-center mb-8 border-4 border-dashed border-brand-dark/10">
                      <ShoppingBag className="w-16 h-16 text-brand-dark opacity-10" />
                    </div>
                    <p className="font-sans text-2xl font-black uppercase italic opacity-20">SYSTEM: EMPTY</p>
                  </div>
                ) : (
                  <div className="space-y-10">
                    {cart.map(item => (
                      <div key={item.id} className="flex gap-6 items-center">
                        <div className="w-24 h-24 border-4 border-brand-dark relative group overflow-hidden">
                          <img 
                            src={item.image} 
                            className="w-full h-full object-cover grayscale" 
                            alt={item.name}
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-sans font-black uppercase text-brand-dark leading-[0.9] text-xl italic tracking-tighter mb-2">{item.name}</h4>
                          <p className="text-xl font-black text-brand-red tracking-widest">${item.price}</p>
                          <div className="flex items-center gap-6 mt-6">
                            <div className="flex items-center border-4 border-brand-dark bg-white">
                               <button 
                                 onClick={() => updateQuantity(item.id, -1)}
                                 className="px-3 py-1 hover:bg-brand-yellow transition-colors font-black"
                               >
                                 <Plus className="w-4 h-4 rotate-45" />
                               </button>
                               <span className="w-10 text-center font-black text-sm">{item.quantity}</span>
                               <button 
                                 onClick={() => updateQuantity(item.id, 1)}
                                 className="px-3 py-1 hover:bg-brand-yellow transition-colors font-black"
                               >
                                 <Plus className="w-4 h-4" />
                               </button>
                            </div>
                            <button 
                              onClick={() => removeFromCart(item.id)}
                              className="text-[10px] uppercase font-black text-brand-red tracking-[0.2em] underline decoration-2 underline-offset-4"
                            >
                              PURGE
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-10 bg-white border-t-8 border-brand-dark">
                  <div className="flex justify-between items-end mb-10">
                    <span className="font-sans text-[10px] font-black uppercase tracking-[0.3em] text-brand-dark/40">Checkout Total</span>
                    <span className="font-sans text-6xl font-black tracking-tighter italic leading-none">${cartTotal.toFixed(2)}</span>
                  </div>
                  <button className="w-full bg-brand-red text-white font-sans py-6 border-b-8 border-brand-dark font-black uppercase tracking-widest text-xl shadow-2xl skew-x-[-4deg] group">
                    <span className="skew-x-[4deg] flex items-center justify-center gap-4 group-hover:translate-x-2 transition-transform">
                      INITIATE ORDER
                      <ChevronRight className="w-8 h-8" />
                    </span>
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
}
