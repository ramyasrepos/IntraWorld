import React, { useState, useEffect } from 'react';
import {
  ShoppingCart, User, Menu, MapPin, Phone, Mail, Star,
  Heart, Plus, Minus, X, ArrowRight, Home, Building2, Store,
  ChefHat, BedDouble, Sofa, UtensilsCrossed, Clock, Award,
  Sparkles, Leaf, Eye, EyeOff, Send, CheckCircle2, LogIn,
  Instagram, Facebook, Twitter, ChevronRight, ChevronLeft, Search, Pause, Play
} from 'lucide-react';

export default function IntraWorld() {
  // ─────────── State ───────────
  const [currentPage, setCurrentPage] = useState('landing');
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [loggedIn, setLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginForm, setLoginForm] = useState({ name: '', email: '', password: '' });
  const [isSignup, setIsSignup] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState('kitchen');
  const [selectedSpace, setSelectedSpace] = useState('home');
  const [feedback, setFeedback] = useState({ name: '', email: '', rating: 0, message: '' });
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [hoverStar, setHoverStar] = useState(0);
  const [pageKey, setPageKey] = useState(0); // triggers re-animation on page change

  useEffect(() => { setPageKey(k => k + 1); window.scrollTo(0, 0); }, [currentPage]);

  // ─────────── Data ───────────
  const products = [
    { id: 1, name: 'LAGOM Lounge Chair',   category: 'Seating',   price: 18999, discount: 25, icon: '🪑', desc: 'Handcrafted oak frame with linen upholstery',   tint: 'bg-amber-100' },
    { id: 2, name: 'HYGGE Floor Lamp',     category: 'Lighting',  price: 7499,  discount: 15, icon: '💡', desc: 'Brass finish with warm ambient glow',           tint: 'bg-yellow-100' },
    { id: 3, name: 'NORDIC Bookshelf',     category: 'Storage',   price: 24999, discount: 30, icon: '📚', desc: 'Solid walnut, 5 tiers, modular design',         tint: 'bg-stone-800' },
    { id: 4, name: 'ZEN Dining Table',     category: 'Tables',    price: 42000, discount: 20, icon: '🪵', desc: 'Live-edge acacia, seats six comfortably',       tint: 'bg-orange-100' },
    { id: 5, name: 'TERRA Ceramic Vase',   category: 'Decor',     price: 2499,  discount: 10, icon: '🏺', desc: 'Hand-thrown stoneware with matte glaze',        tint: 'bg-rose-100' },
    { id: 6, name: 'MERAKI Modular Sofa',  category: 'Seating',   price: 65999, discount: 35, icon: '🛋️', desc: 'Three-seater boucle, fully modular',             tint: 'bg-emerald-100' },
    { id: 7, name: 'ARBOR Planter Set',    category: 'Decor',     price: 3299,  discount: 12, icon: '🪴', desc: 'Trio of terracotta pots on bamboo stand',       tint: 'bg-green-100' },
    { id: 8, name: 'AURORA Pendant',       category: 'Lighting',  price: 11999, discount: 22, icon: '🪔', desc: 'Hand-blown glass globe, dimmable',              tint: 'bg-amber-100' },
    { id: 9, name: 'KYOTO Bed Frame',      category: 'Bedroom',   price: 38999, discount: 28, icon: '🛏️', desc: 'Low-profile teak platform, Queen size',          tint: 'bg-neutral-200' },
    { id: 10,name: 'MOSAIC Area Rug',      category: 'Decor',     price: 8799,  discount: 18, icon: '🧶', desc: '6×9 ft, hand-knotted wool, geometric pattern',  tint: 'bg-red-100' },
  ];

  const timeline = [
    { year: 1990, title: 'The Beginning',       desc: 'Founded in a small workshop in Jaipur with just three artisans crafting bespoke furniture for local homes.' },
    { year: 1998, title: 'First Showroom',      desc: 'Opened our flagship showroom in Mumbai, introducing curated interior design to metropolitan India.' },
    { year: 2005, title: 'Going National',      desc: 'Expanded to twelve cities across India, launching our signature "Room Stories" design consulting service.' },
    { year: 2012, title: 'The Design Studio',   desc: 'Launched Intra Design Studio — in-house architects and designers for commercial and residential projects.' },
    { year: 2018, title: 'Sustainability Pledge', desc: 'Achieved 100% sustainable sourcing. All wood FSC-certified. Zero-waste packaging across every product.' },
    { year: 2021, title: 'Digital First',       desc: 'Launched AR room planner and online flagship — the showroom experience, delivered to your living room.' },
    { year: 2026, title: 'Today',               desc: 'Forty+ stores, two million homes transformed, and still handcrafting every piece with intention.' },
  ];

  const designCatalog = {
    kitchen: {
      home:   [{ n:'Scandi Minimal',    p:['#F5EFE6','#8B6F47','#2C3E3A'], tag:'Light & airy' },
               { n:'Modern Farmhouse',  p:['#FAF7F2','#C97B50','#1B3A2F'], tag:'Rustic charm' },
               { n:'Japanese Zen',      p:['#E8DFD0','#5C4033','#354F52'], tag:'Quiet lines' }],
      office: [{ n:'Compact Pantry',    p:['#ECECEC','#404040','#C97B50'], tag:'Space-smart' },
               { n:'Cafe Corner',       p:['#D4A574','#6B4226','#2C3E3A'], tag:'Team break area' },
               { n:'Executive Bar',     p:['#1A1A1A','#B8860B','#F5EFE6'], tag:'Premium finish' }],
      shop:   [{ n:'Industrial Display',p:['#2A2A2A','#C97B50','#8B8B8B'], tag:'Raw & honest' },
               { n:'Boutique Pantry',   p:['#F5EFE6','#C9A9A6','#5C4033'], tag:'Soft retail' },
               { n:'Open Kitchen',      p:['#FFFFFF','#1B3A2F','#D4A574'], tag:'Chef-forward' }],
    },
    bedroom: {
      home:   [{ n:'Linen Sanctuary',   p:['#F5EFE6','#C9A9A6','#5C4033'], tag:'Calm retreat' },
               { n:'Moody Velvet',      p:['#2C3E3A','#8B6F47','#D4A574'], tag:'Layered warmth' },
               { n:'Coastal Breeze',    p:['#EAF4F4','#A8C5C3','#2C3E3A'], tag:'Light & breezy' }],
      office: [{ n:'Guest Suite',       p:['#FAF7F2','#8B6F47','#1B3A2F'], tag:'Visitor-ready' },
               { n:'Wellness Room',     p:['#E8DFD0','#A3B18A','#344E41'], tag:'Restful pause' },
               { n:'Nap Pod Studio',    p:['#1A1A1A','#C97B50','#F5EFE6'], tag:'Focus & recharge' }],
      shop:   [{ n:'Bedding Gallery',   p:['#F5EFE6','#D4A574','#5C4033'], tag:'Tactile display' },
               { n:'Showroom Suite',    p:['#FFFFFF','#2C3E3A','#C97B50'], tag:'Full lifestyle' },
               { n:'Dream Window',      p:['#EAF4F4','#C9A9A6','#1B3A2F'], tag:'Street-facing wow' }],
    },
    hall: {
      home:   [{ n:'Gallery Living',    p:['#FAF7F2','#2C3E3A','#C97B50'], tag:'Art-forward' },
               { n:'Family Hearth',     p:['#F5EFE6','#8B6F47','#B8462D'], tag:'Gather-round' },
               { n:'Mid-Century',       p:['#E8DFD0','#5C4033','#D4A574'], tag:'Iconic lines' }],
      office: [{ n:'Reception Lounge',  p:['#1A1A1A','#B8860B','#F5EFE6'], tag:'First impression' },
               { n:'Collab Hub',        p:['#FAF7F2','#354F52','#C97B50'], tag:'Open teamwork' },
               { n:'Quiet Library',     p:['#E8DFD0','#5C4033','#1B3A2F'], tag:'Deep work' }],
      shop:   [{ n:'Entrance Scene',    p:['#FFFFFF','#C97B50','#2C3E3A'], tag:'Welcome moment' },
               { n:'Floor Centerpiece', p:['#F5EFE6','#8B6F47','#B8462D'], tag:'Hero display' },
               { n:'Window Story',      p:['#2A2A2A','#D4A574','#F5EFE6'], tag:'Passer-by magnet' }],
    },
    dining: {
      home:   [{ n:'Sunday Table',      p:['#FAF7F2','#C97B50','#1B3A2F'], tag:'Long lunches' },
               { n:'Candlelit Intimate',p:['#2C3E3A','#D4A574','#F5EFE6'], tag:'Evening mood' },
               { n:'Garden Dining',     p:['#EAF4F4','#A3B18A','#5C4033'], tag:'Indoor-outdoor' }],
      office: [{ n:'Boardroom Table',   p:['#1A1A1A','#B8860B','#FFFFFF'], tag:'Decision-making' },
               { n:'Team Canteen',      p:['#F5EFE6','#C97B50','#354F52'], tag:'Casual meals' },
               { n:'Client Dining',     p:['#E8DFD0','#5C4033','#D4A574'], tag:'Hospitality-grade' }],
      shop:   [{ n:'Tasting Bar',       p:['#2A2A2A','#C97B50','#F5EFE6'], tag:'Experiential' },
               { n:'Cafe Seating',      p:['#FAF7F2','#8B6F47','#1B3A2F'], tag:'Dwell-time driver' },
               { n:'Family Diner',      p:['#FFFFFF','#B8462D','#2C3E3A'], tag:'All-ages' }],
    },
  };

  // ─────────── Helpers ───────────
  const inr = (n) => '₹' + n.toLocaleString('en-IN');
  const discounted = (p) => Math.round(p.price * (1 - p.discount/100));
  const cartTotal = cart.reduce((s,i) => s + discounted(i)*i.qty, 0);
  const cartCount = cart.reduce((s,i) => s + i.qty, 0);

  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id);
      if (exists) return prev.map(i => i.id === product.id ? {...i, qty: i.qty+1} : i);
      return [...prev, {...product, qty: 1}];
    });
    setShowCart(true);
  };
  const updateQty = (id, delta) => {
    setCart(prev => prev.map(i => i.id===id ? {...i, qty: Math.max(0, i.qty+delta)} : i).filter(i => i.qty > 0));
  };
  const toggleWish = (id) => {
    setWishlist(w => w.includes(id) ? w.filter(x=>x!==id) : [...w, id]);
  };

  const goTo = (page) => setCurrentPage(page);

  // ─────────── Shared UI ───────────
  const Nav = () => (
    <nav className="sticky top-0 z-40 bg-stone-950/95 backdrop-blur border-b border-stone-700">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <button onClick={() => goTo('landing')} className="flex items-center gap-2 group">
          <div className="w-9 h-9 bg-orange-600 rounded-full flex items-center justify-center text-stone-50 font-serif text-lg">I</div>
          <div className="leading-tight">
            <div className="font-serif text-xl text-amber-400 tracking-tight">Intra World</div>
            <div className="uppercase tracking-widest text-stone-500" style={{fontSize:'10px'}}>est. 1990</div>
          </div>
        </button>
        <div className="hidden md:flex items-center gap-8 text-sm">
          {['history','products','designs','about'].map(p => (
            <button key={p}
              onClick={() => goTo(p)}
              className={`uppercase tracking-widest text-xs font-medium transition-colors ${currentPage===p ? 'text-orange-700' : 'text-stone-200 hover:text-amber-400'}`}>
              {p}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          {loggedIn ? (
            <div className="hidden sm:flex items-center gap-2 text-sm text-stone-200">
              <div className="w-8 h-8 bg-orange-700 rounded-full flex items-center justify-center text-white text-xs font-bold">
                {userName.charAt(0).toUpperCase() || 'U'}
              </div>
              <span className="font-medium">Hi, {userName || 'Guest'}</span>
            </div>
          ) : (
            <button onClick={() => goTo('login')} className="hidden sm:flex items-center gap-2 text-sm text-stone-200 hover:text-amber-400">
              <LogIn size={16}/> Sign in
            </button>
          )}
          <button onClick={() => setShowCart(true)} className="relative p-2 hover:bg-stone-800 rounded-full transition">
            <ShoppingCart size={20} className="text-amber-400"/>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-orange-700 text-white font-bold w-5 h-5 rounded-full flex items-center justify-center animate-in zoom-in" style={{fontSize:'10px'}}>
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );

  const Footer = () => (
    <footer className="bg-black text-stone-50 mt-24 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">
        <div>
          <div className="font-serif text-2xl mb-3">Intra World</div>
          <p className="text-sm text-stone-300 leading-relaxed">Interior decoration, handcrafted with intention since 1990.</p>
          <div className="flex gap-3 mt-5">
            <Instagram size={18} className="hover:text-orange-700 cursor-pointer"/>
            <Facebook size={18} className="hover:text-orange-700 cursor-pointer"/>
            <Twitter size={18} className="hover:text-orange-700 cursor-pointer"/>
          </div>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-widest text-orange-700 mb-3">Explore</h4>
          <ul className="space-y-2 text-sm text-stone-300">
            {['history','products','designs','about'].map(p => (
              <li key={p}><button onClick={()=>goTo(p)} className="hover:text-stone-50 capitalize">{p}</button></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-widest text-orange-700 mb-3">Contact</h4>
          <ul className="space-y-2 text-sm text-stone-300">
            <li className="flex items-center gap-2"><Phone size={14}/> +91 80 4567 8900</li>
            <li className="flex items-center gap-2"><Mail size={14}/> hello@intraworld.in</li>
            <li className="flex items-center gap-2"><MapPin size={14}/> Bengaluru · Mumbai · Jaipur</li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-widest text-orange-700 mb-3">Newsletter</h4>
          <p className="text-sm text-stone-300 mb-3">Monthly design notes, no spam.</p>
          <div className="flex">
            <input type="email" placeholder="you@email.com" className="flex-1 bg-stone-950/10 border border-stone-500 px-3 py-2 text-sm rounded-l focus:outline-none focus:border-orange-700"/>
            <button className="bg-orange-700 px-4 rounded-r hover:bg-orange-800 transition"><ArrowRight size={16}/></button>
          </div>
        </div>
      </div>
      <div className="border-t border-stone-700 py-4 text-center text-xs text-stone-400">
        © 2026 Intra World. Crafted for people who care how home feels.
      </div>
    </footer>
  );

  // ─────────── Cart Drawer ───────────
  const CartDrawer = () => (
    <>
      {showCart && <div className="fixed inset-0 bg-black/40 z-50 animate-in fade-in" onClick={()=>setShowCart(false)}/>}
      <aside className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-stone-950 z-50 shadow-2xl transition-transform duration-500 ${showCart ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>
        <div className="flex items-center justify-between p-6 border-b border-stone-700">
          <h3 className="font-serif text-xl text-amber-400">Your Cart</h3>
          <button onClick={()=>setShowCart(false)} className="p-1 hover:bg-stone-800 rounded-full"><X size={20}/></button>
        </div>
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-20 text-stone-500">
              <ShoppingCart size={40} className="mx-auto mb-3 opacity-30"/>
              <p className="text-sm">Your cart is empty.</p>
              <button onClick={()=>{setShowCart(false); goTo('products');}} className="mt-4 text-orange-700 text-sm underline">Browse products</button>
            </div>
          ) : cart.map(item => (
            <div key={item.id} className="flex gap-3 bg-stone-900 p-3 rounded-lg border border-stone-800">
              <div className={`w-16 h-16 rounded ${item.tint} flex items-center justify-center text-2xl`}>{item.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm text-amber-400 truncate">{item.name}</div>
                <div className="text-xs text-stone-500">{item.category}</div>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center border border-stone-700 rounded">
                    <button onClick={()=>updateQty(item.id,-1)} className="px-2 py-0.5 hover:bg-stone-900"><Minus size={12}/></button>
                    <span className="px-2 text-xs">{item.qty}</span>
                    <button onClick={()=>updateQty(item.id,1)} className="px-2 py-0.5 hover:bg-stone-900"><Plus size={12}/></button>
                  </div>
                  <div className="text-sm font-semibold text-amber-400">{inr(discounted(item)*item.qty)}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <div className="border-t border-stone-700 p-6 bg-stone-900">
            <div className="flex justify-between mb-1 text-sm"><span className="text-stone-300">Subtotal</span><span className="font-semibold">{inr(cartTotal)}</span></div>
            <div className="flex justify-between mb-4 text-xs text-stone-500"><span>Free shipping over ₹5,000</span><span>✓ Eligible</span></div>
            <button className="w-full bg-orange-600 text-stone-50 py-3 rounded font-medium tracking-wide hover:bg-stone-800 transition">Checkout →</button>
          </div>
        )}
      </aside>
    </>
  );

  // ─────────── PAGE 1 · Landing ───────────
  const Landing = () => (
    <div key={pageKey} className="min-h-screen bg-gradient-to-br from-stone-950 via-stone-900 to-stone-800 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-20 -left-20 w-96 h-96 bg-orange-700/20 rounded-full blur-3xl"/>
      <div className="absolute bottom-0 -right-20 bg-emerald-700/20 rounded-full blur-3xl" style={{width:'500px',height:'500px'}}/>
      <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-amber-500/25 rounded-full blur-3xl"/>

      {/* Grain overlay */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{backgroundImage:'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")'}}/>

      <div className="relative max-w-7xl mx-auto px-6 pt-10 pb-20">
        {/* Top bar */}
        <div className="flex justify-between items-center mb-16 animate-in fade-in slide-in-from-top duration-700">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center text-stone-50 font-serif">I</div>
            <div className="text-xs uppercase tracking-widest text-stone-300">Since 1990</div>
          </div>
          <button onClick={()=>goTo('login')} className="flex items-center gap-2 text-sm text-stone-200 hover:text-amber-400 transition">
            Sign in <ArrowRight size={14}/>
          </button>
        </div>

        {/* Hero */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 animate-in fade-in slide-in-from-left duration-700 delay-100">
            <div className="inline-flex items-center gap-2 bg-stone-900/60 backdrop-blur border border-stone-700 rounded-full px-4 py-1.5 mb-6">
              <Sparkles size={12} className="text-orange-700"/>
              <span className="text-xs uppercase tracking-widest text-stone-200">Spring Collection 2026</span>
            </div>
            <h1 className="font-serif text-6xl md:text-8xl text-amber-400 mb-6" style={{lineHeight:'0.9'}}>
              Intra<br/>
              <span className="italic text-orange-700">World</span>
            </h1>
            <p className="text-lg md:text-xl text-stone-200 leading-relaxed max-w-md mb-8">
              Where your walls find their voice. Handcrafted interior pieces, tailored rooms, and designs that feel like home before you even move in.
            </p>
            <div className="flex flex-wrap gap-3">
              <button onClick={()=>goTo('login')} className="group bg-orange-600 text-stone-50 px-8 py-4 rounded-full font-medium tracking-wide flex items-center gap-2 hover:bg-stone-800 transition-all hover:gap-3">
                Enter the World <ArrowRight size={18} className="transition-transform group-hover:translate-x-1"/>
              </button>
              <button onClick={()=>goTo('products')} className="bg-stone-900/60 backdrop-blur border border-stone-700 text-amber-400 px-8 py-4 rounded-full font-medium hover:bg-stone-900 transition">
                Browse Shop
              </button>
            </div>
            <div className="mt-12 flex gap-8 text-sm">
              <div><div className="font-serif text-3xl text-amber-400">36</div><div className="text-xs uppercase tracking-wider text-stone-500">Years crafting</div></div>
              <div><div className="font-serif text-3xl text-amber-400">40+</div><div className="text-xs uppercase tracking-wider text-stone-500">Showrooms</div></div>
              <div><div className="font-serif text-3xl text-amber-400">2M</div><div className="text-xs uppercase tracking-wider text-stone-500">Homes shaped</div></div>
            </div>
          </div>

          {/* Visual collage */}
          <div className="lg:col-span-6 relative animate-in fade-in slide-in-from-right duration-700 delay-200" style={{height:'500px'}}>
            <div className="absolute top-0 right-10 w-52 h-64 bg-gradient-to-br from-amber-500 to-orange-700 rounded-3xl shadow-2xl rotate-3 flex items-end justify-center p-6 overflow-hidden">
              <div className="leading-none" style={{fontSize:'120px'}}>🛋️</div>
            </div>
            <div className="absolute top-20 left-0 w-48 h-60 bg-gradient-to-br from-emerald-800 to-emerald-950 rounded-3xl shadow-2xl -rotate-6 flex items-end justify-center p-6 overflow-hidden">
              <div className="leading-none" style={{fontSize:'100px'}}>💡</div>
            </div>
            <div className="absolute bottom-10 right-24 w-56 h-56 bg-gradient-to-br from-stone-100 to-amber-200 rounded-3xl shadow-2xl rotate-6 flex items-center justify-center overflow-hidden">
              <div className="leading-none" style={{fontSize:'110px'}}>🪴</div>
            </div>
            <div className="absolute bottom-0 left-10 w-44 h-44 bg-gradient-to-br from-orange-800 to-orange-700 rounded-3xl shadow-2xl rotate-12 flex items-center justify-center">
              <div className="leading-none" style={{fontSize:'90px'}}>🏺</div>
            </div>
            <div className="absolute top-48 left-36 bg-stone-900/90 backdrop-blur px-4 py-3 rounded-2xl shadow-lg flex items-center gap-2 animate-pulse">
              <div className="w-2 h-2 bg-green-500 rounded-full"/>
              <div className="text-xs"><div className="font-semibold text-amber-400">247 online</div><div className="text-stone-500">shopping now</div></div>
            </div>
          </div>
        </div>

        {/* Feature strip */}
        <div className="mt-24 grid md:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom duration-700 delay-300">
          {[
            { icon: <Leaf size={18}/>,    t:'Sustainably sourced',  d:'FSC-certified wood, zero-waste packaging' },
            { icon: <Award size={18}/>,   t:'Handcrafted',          d:'Made by artisans in India, piece by piece' },
            { icon: <Sparkles size={18}/>,t:'Design consults',      d:'Free 30-min session with our studio' },
            { icon: <Clock size={18}/>,   t:'10-year guarantee',    d:'Because good design should last' },
          ].map((f,i) => (
            <div key={i} className="bg-stone-900/60 backdrop-blur border border-stone-800 rounded-2xl p-5 hover:bg-stone-900 transition">
              <div className="w-10 h-10 bg-orange-600 text-stone-50 rounded-full flex items-center justify-center mb-3">{f.icon}</div>
              <div className="font-serif text-lg text-amber-400 mb-1">{f.t}</div>
              <div className="text-sm text-stone-300">{f.d}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // ─────────── PAGE 2 · Login ───────────
  const Login = () => {
    const handleSubmit = () => {
      if (loginForm.email && loginForm.password) {
        setLoggedIn(true);
        setUserName(loginForm.name || loginForm.email.split('@')[0]);
        goTo('history');
      }
    };
    return (
      <div key={pageKey} className="min-h-screen grid lg:grid-cols-2 bg-stone-950">
        {/* Left visual */}
        <div className="hidden lg:flex relative bg-gradient-to-br from-emerald-800 via-stone-900 to-stone-900 p-12 flex-col justify-between overflow-hidden">
          <div className="absolute top-10 right-10 w-64 h-64 bg-orange-700/30 rounded-full blur-3xl"/>
          <div className="absolute bottom-20 left-0 w-80 h-80 bg-amber-500/20 rounded-full blur-3xl"/>
          <div className="relative animate-in fade-in slide-in-from-top duration-700">
            <div className="flex items-center gap-2 text-stone-50">
              <div className="w-10 h-10 bg-stone-950 rounded-full flex items-center justify-center text-amber-400 font-serif">I</div>
              <span className="font-serif text-2xl">Intra World</span>
            </div>
          </div>
          <div className="relative animate-in fade-in duration-700 delay-200">
            <h2 className="font-serif text-5xl text-stone-50 leading-tight mb-4">
              "The best rooms have nothing to prove — they just <em className="text-amber-500">feel right</em>."
            </h2>
            <p className="text-stone-300">— Anaya Desai, Founder</p>
          </div>
          <div className="relative flex gap-4 animate-in fade-in slide-in-from-bottom duration-700 delay-300">
            {['🪑','🛋️','🛏️','🪴'].map((e,i)=>(
              <div key={i} className="w-16 h-16 bg-stone-950/10 backdrop-blur border border-stone-50/20 rounded-2xl flex items-center justify-center text-3xl">{e}</div>
            ))}
          </div>
        </div>

        {/* Right form */}
        <div className="flex items-center justify-center p-8">
          <div className="w-full max-w-md animate-in fade-in slide-in-from-right duration-700">
            <button onClick={()=>goTo('landing')} className="text-sm text-stone-500 hover:text-amber-400 mb-8 flex items-center gap-1">
              ← Back to home
            </button>
            <h1 className="font-serif text-4xl text-amber-400 mb-2">{isSignup ? 'Join Intra World' : 'Welcome back'}</h1>
            <p className="text-stone-300 mb-8">{isSignup ? 'Start building rooms you love.' : 'Sign in to continue your story.'}</p>

            <div className="space-y-4">
              {isSignup && (
                <div>
                  <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Full Name</label>
                  <input type="text" value={loginForm.name} onChange={e=>setLoginForm({...loginForm,name:e.target.value})}
                    className="w-full px-4 py-3 bg-stone-900 border border-stone-800 rounded-lg focus:outline-none focus:border-orange-700 focus:bg-stone-900 transition" placeholder="Joy Kumar"/>
                </div>
              )}
              <div>
                <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Email</label>
                <input type="email" value={loginForm.email} onChange={e=>setLoginForm({...loginForm,email:e.target.value})}
                  className="w-full px-4 py-3 bg-stone-900 border border-stone-800 rounded-lg focus:outline-none focus:border-orange-700 focus:bg-stone-900 transition" placeholder="you@email.com"/>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Password</label>
                <div className="relative">
                  <input type={showPassword ? 'text' : 'password'} value={loginForm.password} onChange={e=>setLoginForm({...loginForm,password:e.target.value})}
                    className="w-full px-4 py-3 pr-12 bg-stone-900 border border-stone-800 rounded-lg focus:outline-none focus:border-orange-700 focus:bg-stone-900 transition" placeholder="••••••••"/>
                  <button onClick={()=>setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-300">
                    {showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
                  </button>
                </div>
              </div>
              {!isSignup && <div className="text-right"><button className="text-xs text-orange-700 hover:underline">Forgot password?</button></div>}
              <button onClick={handleSubmit}
                className="w-full bg-orange-600 text-stone-50 py-3 rounded-lg font-medium tracking-wide hover:bg-stone-800 transition group flex items-center justify-center gap-2">
                {isSignup ? 'Create account' : 'Sign in'}
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1"/>
              </button>

              <div className="flex items-center gap-3 my-6">
                <div className="flex-1 h-px bg-stone-800"/>
                <span className="text-xs uppercase tracking-widest text-stone-400">or</span>
                <div className="flex-1 h-px bg-stone-800"/>
              </div>
              <button onClick={handleSubmit} className="w-full border border-stone-700 py-3 rounded-lg font-medium hover:bg-stone-950 transition">
                Continue as guest
              </button>

              <p className="text-center text-sm text-stone-300 mt-6">
                {isSignup ? 'Already have an account? ' : 'New to Intra World? '}
                <button onClick={()=>setIsSignup(!isSignup)} className="text-orange-700 font-medium hover:underline">
                  {isSignup ? 'Sign in' : 'Create one'}
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ─────────── PAGE 3 · History ───────────
  const History = () => (
    <div key={pageKey} className="min-h-screen bg-stone-950">
      <Nav/>
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-20 animate-in fade-in slide-in-from-top duration-700">
          <div className="text-xs uppercase tracking-widest text-orange-700 mb-4">Our Story</div>
          <h1 className="font-serif text-5xl md:text-7xl text-amber-400 mb-6">Thirty-six years<br/>of <em className="text-orange-700">making rooms</em></h1>
          <p className="text-lg text-stone-300 max-w-2xl mx-auto leading-relaxed">
            From a three-person workshop to forty showrooms — our story is one of patient hands, honest materials, and the belief that a well-made room can change a day.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Central line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-orange-700 to-transparent md:-translate-x-px"/>

          {timeline.map((ev, i) => {
            const leftSide = i % 2 === 0;
            return (
              <div key={ev.year} className="relative mb-16 md:mb-24 animate-in fade-in slide-in-from-bottom duration-700" style={{animationDelay: `${i*80}ms`}}>
                <div className={`flex items-start gap-6 md:gap-0 ${leftSide ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className={`relative md:w-1/2 ${leftSide ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'}`}>
                    {/* Timeline dot, sits on the center line */}
                    <div className="hidden md:block absolute top-6 w-5 h-5 rounded-full bg-orange-600 border-4 border-stone-50 z-10"
                      style={leftSide ? {right:'-10px'} : {left:'-10px'}}/>
                    {/* Mobile dot */}
                    <div className="md:hidden absolute top-6 left-6 w-5 h-5 rounded-full bg-orange-600 border-4 border-stone-50 z-10" style={{transform:'translateX(-50%)'}}/>
                    <div className="pl-16 md:pl-0">
                      <div className="font-serif text-5xl md:text-6xl text-orange-700">{ev.year}</div>
                    </div>
                  </div>
                  <div className={`md:w-1/2 pl-16 ${leftSide ? 'md:pl-12' : 'md:pr-12 md:pl-0'}`}>
                    <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
                      <h3 className="font-serif text-2xl text-amber-400 mb-2">{ev.title}</h3>
                      <p className="text-stone-300 leading-relaxed">{ev.desc}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 animate-in fade-in duration-700">
          <p className="font-serif italic text-xl text-stone-200 mb-6">"The next chapter is yours to write."</p>
          <button onClick={()=>goTo('products')} className="group bg-orange-600 text-stone-50 px-8 py-4 rounded-full font-medium tracking-wide hover:bg-stone-800 transition flex items-center gap-2 mx-auto">
            Explore the collection <ArrowRight size={18} className="transition-transform group-hover:translate-x-1"/>
          </button>
        </div>
      </div>
      <Footer/>
    </div>
  );

  // ─────────── PAGE 4 · Products ───────────
  const Products = () => {
    const [sortBy, setSortBy] = useState('featured');
    const [filterCat, setFilterCat] = useState('All');
    const [activeSlide, setActiveSlide] = useState(0);
    const [paused, setPaused] = useState(false);

    // Auto-advance every 4 seconds unless paused
    useEffect(() => {
      if (paused) return;
      const t = setInterval(() => setActiveSlide(s => (s + 1) % products.length), 4000);
      return () => clearInterval(t);
    }, [paused]);

    const nextSlide = () => setActiveSlide(s => (s + 1) % products.length);
    const prevSlide = () => setActiveSlide(s => (s - 1 + products.length) % products.length);

    const cats = ['All', ...new Set(products.map(p => p.category))];
    let list = filterCat === 'All' ? products : products.filter(p => p.category === filterCat);
    if (sortBy === 'priceAsc')  list = [...list].sort((a,b) => discounted(a) - discounted(b));
    if (sortBy === 'priceDesc') list = [...list].sort((a,b) => discounted(b) - discounted(a));
    if (sortBy === 'discount')  list = [...list].sort((a,b) => b.discount - a.discount);

    return (
      <div key={pageKey} className="min-h-screen bg-stone-950">
        <Nav/>

        {/* ─── FEATURED CAROUSEL ─── */}
        <div className="max-w-7xl mx-auto px-6 pt-8">
          <div
            className="relative rounded-3xl overflow-hidden border border-stone-800 bg-stone-900 shadow-2xl animate-in fade-in slide-in-from-top duration-700"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {/* Slides track */}
            <div
              className="flex ease-out"
              style={{transform: `translateX(-${activeSlide * 100}%)`, transition: 'transform 700ms ease-out'}}
            >
              {products.map(p => (
                <div key={p.id} className="min-w-full grid md:grid-cols-2">
                  {/* Picture side */}
                  <div className={`relative ${p.tint} flex items-center justify-center overflow-hidden`} style={{minHeight:'380px'}}>
                    <div className="absolute top-6 left-6 bg-orange-600 text-white font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg" style={{fontSize:'10px'}}>
                      −{p.discount}% OFF
                    </div>
                    <div className="absolute top-6 right-6 bg-stone-900/80 backdrop-blur text-stone-50 uppercase tracking-widest px-3 py-1 rounded-full" style={{fontSize:'10px'}}>
                      {p.category}
                    </div>
                    <div className="transition-transform duration-1000" style={{fontSize:'180px', filter:'drop-shadow(0 20px 40px rgba(0,0,0,0.3))'}}>
                      {p.icon}
                    </div>
                  </div>

                  {/* Text side */}
                  <div className="p-8 md:p-14 flex flex-col justify-center bg-gradient-to-br from-stone-900 to-stone-950">
                    <div className="text-xs uppercase tracking-widest text-amber-400 mb-4 flex items-center gap-2">
                      <Sparkles size={12}/> Featured · {String(products.indexOf(p)+1).padStart(2,'0')} / {String(products.length).padStart(2,'0')}
                    </div>
                    <h2 className="font-serif font-bold text-4xl md:text-5xl text-stone-50 leading-tight mb-4">
                      {p.name}
                    </h2>
                    <p className="text-stone-300 leading-relaxed mb-6 max-w-md">{p.desc}</p>
                    <div className="flex items-baseline gap-3 mb-8 flex-wrap">
                      <span className="text-stone-500 line-through text-base">{inr(p.price)}</span>
                      <span className="font-serif font-bold text-3xl text-amber-400">{inr(discounted(p))}</span>
                      <span className="text-xs text-emerald-400 font-semibold">Save {inr(p.price - discounted(p))}</span>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <button onClick={() => addToCart(p)}
                        className="group bg-orange-600 text-stone-50 px-6 py-3 rounded-full font-bold tracking-wide hover:bg-orange-500 transition flex items-center gap-2">
                        <ShoppingCart size={16}/> Add to cart
                        <ArrowRight size={14} className="transition-transform group-hover:translate-x-1"/>
                      </button>
                      <button onClick={() => toggleWish(p.id)}
                        className="bg-stone-800 border border-stone-700 text-stone-50 px-5 py-3 rounded-full font-medium hover:border-amber-400 transition flex items-center gap-2">
                        <Heart size={16} className={wishlist.includes(p.id) ? 'fill-orange-600 text-orange-600' : ''}/>
                        {wishlist.includes(p.id) ? 'Wishlisted' : 'Save'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Prev / Next arrows */}
            <button onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-stone-900/70 backdrop-blur border border-stone-700 text-stone-50 flex items-center justify-center hover:bg-orange-600 hover:border-orange-600 transition z-10"
              aria-label="Previous">
              <ChevronLeft size={20}/>
            </button>
            <button onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-stone-900/70 backdrop-blur border border-stone-700 text-stone-50 flex items-center justify-center hover:bg-orange-600 hover:border-orange-600 transition z-10"
              aria-label="Next">
              <ChevronRight size={20}/>
            </button>

            {/* Bottom controls: pause/play + dots */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-stone-900/70 backdrop-blur border border-stone-700 rounded-full px-4 py-2 z-10">
              <button onClick={() => setPaused(p => !p)} className="text-stone-200 hover:text-amber-400 transition" aria-label={paused ? 'Play' : 'Pause'}>
                {paused ? <Play size={14}/> : <Pause size={14}/>}
              </button>
              <div className="w-px h-4 bg-stone-700"/>
              <div className="flex gap-1.5">
                {products.map((_, i) => (
                  <button key={i} onClick={() => setActiveSlide(i)}
                    className={`h-1.5 rounded-full transition-all duration-500 ${activeSlide === i ? 'w-6 bg-amber-400' : 'w-1.5 bg-stone-600 hover:bg-stone-400'}`}
                    aria-label={`Slide ${i+1}`}/>
                ))}
              </div>
            </div>

            {/* Progress bar */}
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-stone-800">
              <div
                key={activeSlide + (paused ? '-p' : '')}
                className="h-full bg-amber-400"
                style={{
                  animation: paused ? 'none' : 'intra-progress 4000ms linear forwards'
                }}
              />
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 animate-in fade-in slide-in-from-top duration-700">
            <div>
              <div className="text-xs uppercase tracking-widest text-orange-700 mb-2">Browse all ten</div>
              <h1 className="font-serif font-bold text-5xl text-amber-400">The full collection.</h1>
              <p className="text-stone-300 mt-2">Every item handcrafted, guaranteed for a decade.</p>
            </div>
            <div className="flex gap-3">
              <select value={sortBy} onChange={e=>setSortBy(e.target.value)} className="px-4 py-2 bg-stone-900 border border-stone-700 rounded-full text-sm focus:outline-none focus:border-orange-700">
                <option value="featured">Featured</option>
                <option value="priceAsc">Price: Low → High</option>
                <option value="priceDesc">Price: High → Low</option>
                <option value="discount">Biggest discount</option>
              </select>
            </div>
          </div>

          {/* Category pills */}
          <div className="flex flex-wrap gap-2 mb-10 animate-in fade-in duration-700">
            {cats.map(c => (
              <button key={c} onClick={()=>setFilterCat(c)}
                className={`px-4 py-1.5 text-xs uppercase tracking-widest rounded-full border transition ${filterCat===c ? 'bg-orange-600 text-stone-50 border-orange-600' : 'bg-stone-900 border-stone-700 text-stone-200 hover:border-orange-600'}`}>
                {c}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {list.map((p, i) => {
              const finalPrice = discounted(p);
              const isLiked = wishlist.includes(p.id);
              return (
                <div key={p.id} className="group bg-stone-900 rounded-2xl overflow-hidden border border-stone-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 animate-in fade-in slide-in-from-bottom" style={{animationDelay:`${i*50}ms`, animationDuration:'500ms'}}>
                  <div className={`relative aspect-square ${p.tint} flex items-center justify-center overflow-hidden`}>
                    <div className="text-8xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">{p.icon}</div>
                    <div className="absolute top-3 left-3 bg-orange-800 text-white font-bold uppercase tracking-wider px-2 py-1 rounded" style={{fontSize:'10px'}}>
                      −{p.discount}% OFF
                    </div>
                    <button onClick={()=>toggleWish(p.id)} className="absolute top-3 right-3 w-9 h-9 bg-stone-900/90 backdrop-blur rounded-full flex items-center justify-center hover:bg-stone-900 transition">
                      <Heart size={16} className={isLiked ? 'fill-orange-800 text-orange-800' : 'text-stone-300'}/>
                    </button>
                  </div>
                  <div className="p-5">
                    <div className="uppercase tracking-widest text-stone-500 mb-1" style={{fontSize:'10px'}}>{p.category}</div>
                    <h3 className="font-serif font-bold text-lg text-amber-400 mb-1 truncate">{p.name}</h3>
                    <p className="text-xs text-stone-300 mb-4 line-clamp-2 h-8">{p.desc}</p>
                    <div className="flex items-end justify-between mb-3">
                      <div>
                        <div className="text-xs text-stone-400 line-through">{inr(p.price)}</div>
                        <div className="font-serif text-xl text-amber-400">{inr(finalPrice)}</div>
                      </div>
                      <div className="text-xs text-emerald-700 font-semibold">Save {inr(p.price - finalPrice)}</div>
                    </div>
                    <button onClick={()=>addToCart(p)}
                      className="w-full bg-orange-600 text-stone-50 py-2.5 rounded-full text-sm font-medium tracking-wide hover:bg-orange-700 transition flex items-center justify-center gap-2 group/btn">
                      <ShoppingCart size={14}/> Add to cart
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <Footer/>
      </div>
    );
  };

  // ─────────── PAGE 5 · Designs ───────────
  const Designs = () => {
    const rooms = [
      { id: 'kitchen', label: 'Kitchen',      icon: <ChefHat size={16}/> },
      { id: 'bedroom', label: 'Bedroom',      icon: <BedDouble size={16}/> },
      { id: 'hall',    label: 'Hall',         icon: <Sofa size={16}/> },
      { id: 'dining',  label: 'Dining Room',  icon: <UtensilsCrossed size={16}/> },
    ];
    const spaces = [
      { id: 'home',   label: 'Home',    icon: <Home size={14}/> },
      { id: 'office', label: 'Office',  icon: <Building2 size={14}/> },
      { id: 'shop',   label: 'Shop',    icon: <Store size={14}/> },
    ];
    const current = designCatalog[selectedRoom][selectedSpace];

    return (
      <div key={pageKey} className="min-h-screen bg-stone-950">
        <Nav/>
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center mb-10 animate-in fade-in slide-in-from-top duration-700">
            <div className="text-xs uppercase tracking-widest text-orange-700 mb-2">Design Studio</div>
            <h1 className="font-serif text-5xl md:text-6xl text-amber-400">Rooms, reimagined.</h1>
            <p className="text-stone-300 mt-3 max-w-xl mx-auto">Pick a room and a space — we'll show you designs tailored to how you actually live and work.</p>
          </div>

          {/* Space menu (horizontal top) */}
          <div className="flex justify-center gap-2 mb-4 animate-in fade-in duration-700">
            {spaces.map(s => (
              <button key={s.id} onClick={()=>setSelectedSpace(s.id)}
                className={`flex items-center gap-2 px-5 py-2 text-xs uppercase tracking-widest rounded-full border transition ${selectedSpace===s.id ? 'bg-orange-700 text-white border-orange-700' : 'bg-stone-900 border-stone-700 text-stone-200 hover:border-orange-700'}`}>
                {s.icon} {s.label}
              </button>
            ))}
          </div>

          {/* Room tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12 animate-in fade-in duration-700">
            {rooms.map(r => (
              <button key={r.id} onClick={()=>setSelectedRoom(r.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full border-2 text-sm font-medium transition ${selectedRoom===r.id ? 'bg-orange-600 text-stone-50 border-orange-600' : 'bg-stone-900 border-stone-700 text-stone-200 hover:border-orange-600'}`}>
                {r.icon} {r.label}
              </button>
            ))}
          </div>

          {/* Designs grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {current.map((d, i) => (
              <div key={d.n + selectedRoom + selectedSpace} className="group cursor-pointer animate-in fade-in slide-in-from-bottom duration-500" style={{animationDelay:`${i*80}ms`}}>
                <div className="relative rounded-3xl overflow-hidden shadow-lg group-hover:shadow-2xl transition mb-4"
                  style={{aspectRatio:'4/5', background: `linear-gradient(135deg, ${d.p[0]} 0%, ${d.p[1]} 50%, ${d.p[2]} 100%)`}}>
                  {/* Mock room illustration */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-between">
                    {/* Ceiling / ambient */}
                    <div className="flex justify-end gap-2">
                      <div className="w-8 h-1 rounded-full" style={{background: d.p[2]}}/>
                      <div className="w-12 h-1 rounded-full" style={{background: d.p[2]}}/>
                    </div>

                    {/* Main visual element depending on room */}
                    <div className="relative flex items-end justify-center">
                      <div className="opacity-80 group-hover:scale-105 transition-transform duration-500" style={{fontSize:'140px'}}>
                        {selectedRoom==='kitchen' && '🍳'}
                        {selectedRoom==='bedroom' && '🛏️'}
                        {selectedRoom==='hall'    && '🛋️'}
                        {selectedRoom==='dining'  && '🍽️'}
                      </div>
                    </div>

                    {/* Floor */}
                    <div className="flex gap-1 h-3">
                      <div className="flex-1 rounded" style={{background: d.p[1], opacity:0.7}}/>
                      <div className="flex-1 rounded" style={{background: d.p[2], opacity:0.5}}/>
                      <div className="flex-1 rounded" style={{background: d.p[1], opacity:0.7}}/>
                    </div>
                  </div>

                  {/* Overlay info on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 group-hover:opacity-100 transition flex items-end p-6">
                    <button className="bg-stone-900 text-amber-400 px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2">
                      View design <ArrowRight size={14}/>
                    </button>
                  </div>
                </div>

                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-serif text-xl text-amber-400">{d.n}</h3>
                    <p className="text-xs uppercase tracking-widest text-stone-500 mt-1">{d.tag}</p>
                  </div>
                  <div className="flex gap-1 mt-1">
                    {d.p.map((c,j) => (
                      <div key={j} className="w-5 h-5 rounded-full border border-white shadow" style={{background:c}}/>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Consult strip */}
          <div className="mt-20 bg-orange-600 rounded-3xl p-10 md:p-14 text-stone-50 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-60 h-60 bg-orange-700/30 rounded-full blur-3xl"/>
            <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <div className="text-xs uppercase tracking-widest text-amber-500 mb-2">Free consultation</div>
                <h3 className="font-serif text-3xl md:text-4xl mb-2">Not sure where to start?</h3>
                <p className="text-stone-300">Book a 30-minute call with a designer. We'll sketch the room on you in real-time.</p>
              </div>
              <button onClick={()=>goTo('about')} className="bg-orange-700 hover:bg-orange-800 transition px-8 py-4 rounded-full font-medium tracking-wide flex items-center gap-2 whitespace-nowrap">
                Book a consult <ArrowRight size={18}/>
              </button>
            </div>
          </div>
        </div>
        <Footer/>
      </div>
    );
  };

  // ─────────── PAGE 6 · About / Location / Feedback ───────────
  const About = () => {
    const submitFeedback = () => {
      if (feedback.name && feedback.email && feedback.rating > 0 && feedback.message) {
        setFeedbackSubmitted(true);
      }
    };
    return (
      <div key={pageKey} className="min-h-screen bg-stone-950">
        <Nav/>
        <div className="max-w-7xl mx-auto px-6 py-12">
          {/* Header */}
          <div className="text-center mb-16 animate-in fade-in slide-in-from-top duration-700">
            <div className="text-xs uppercase tracking-widest text-orange-700 mb-2">About · Locations · Contact</div>
            <h1 className="font-serif text-5xl md:text-6xl text-amber-400">Come say hi.</h1>
          </div>

          {/* About blocks */}
          <div className="grid md:grid-cols-3 gap-8 mb-20 animate-in fade-in duration-700">
            <div className="bg-stone-900 rounded-3xl p-8 border border-stone-800">
              <div className="w-12 h-12 bg-orange-600 text-stone-50 rounded-full flex items-center justify-center mb-4"><Leaf size={20}/></div>
              <h3 className="font-serif text-xl text-amber-400 mb-2">Our Philosophy</h3>
              <p className="text-sm text-stone-300 leading-relaxed">Rooms should hold you. We craft pieces that are patient, honest, and made for actual lives — not just photographs.</p>
            </div>
            <div className="bg-stone-900 rounded-3xl p-8 border border-stone-800">
              <div className="w-12 h-12 bg-orange-700 text-white rounded-full flex items-center justify-center mb-4"><Award size={20}/></div>
              <h3 className="font-serif text-xl text-amber-400 mb-2">Our Craft</h3>
              <p className="text-sm text-stone-300 leading-relaxed">Over 400 artisans across Jaipur, Jodhpur, and Channapatna hand-make every product. No factory lines, no shortcuts.</p>
            </div>
            <div className="bg-stone-900 rounded-3xl p-8 border border-stone-800">
              <div className="w-12 h-12 bg-orange-800 text-white rounded-full flex items-center justify-center mb-4"><Sparkles size={20}/></div>
              <h3 className="font-serif text-xl text-amber-400 mb-2">Our Promise</h3>
              <p className="text-sm text-stone-300 leading-relaxed">10-year guarantee. Free in-home consult. Lifetime repair program. Because furniture is a relationship, not a transaction.</p>
            </div>
          </div>

          {/* Locations */}
          <div className="mb-20">
            <h2 className="font-serif text-3xl text-amber-400 mb-8 text-center">Where to find us</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Map visual */}
              <div className="relative bg-gradient-to-br from-stone-800 via-stone-900 to-black rounded-3xl overflow-hidden" style={{aspectRatio:'4/3'}}>
                {/* stylised india map with pins */}
                <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full">
                  <path d="M150 60 Q200 40 250 70 L280 120 Q300 160 290 220 L260 300 Q220 360 180 340 L130 300 Q100 240 110 180 Q115 120 150 60 Z"
                    fill="#1B3A2F" opacity="0.25"/>
                </svg>
                {[
                  { x:'38%', y:'68%', label:'Bengaluru', primary:true },
                  { x:'28%', y:'48%', label:'Mumbai' },
                  { x:'40%', y:'32%', label:'Jaipur' },
                  { x:'50%', y:'38%', label:'Delhi' },
                  { x:'58%', y:'72%', label:'Chennai' },
                ].map((m,i) => (
                  <div key={i} className="absolute -translate-x-1/2 -translate-y-full" style={{left:m.x, top:m.y}}>
                    <div className={`relative ${m.primary ? 'scale-125' : ''}`}>
                      <div className={`absolute inset-0 ${m.primary ? 'bg-orange-700' : 'bg-orange-600'} rounded-full animate-ping opacity-40`}/>
                      <div className={`relative w-4 h-4 ${m.primary ? 'bg-orange-700' : 'bg-orange-600'} rounded-full border-2 border-white shadow`}/>
                      <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-1 font-semibold whitespace-nowrap ${m.primary ? 'text-orange-800' : 'text-amber-400'}`} style={{fontSize:'10px'}}>{m.label}</div>
                    </div>
                  </div>
                ))}
                <div className="absolute bottom-4 left-4 text-xs text-amber-400/70">40+ locations across India</div>
              </div>

              {/* Contact + address list */}
              <div className="space-y-4">
                <div className="bg-orange-600 text-stone-50 rounded-2xl p-6">
                  <div className="text-xs uppercase tracking-widest text-amber-500 mb-2">Flagship Store</div>
                  <h3 className="font-serif text-2xl mb-3">Intra World · Bengaluru</h3>
                  <div className="space-y-2 text-sm text-stone-300">
                    <div className="flex items-start gap-2"><MapPin size={14} className="mt-0.5 shrink-0"/> 42, Lavelle Road, Shanthala Nagar, Bengaluru, Karnataka 560001</div>
                    <div className="flex items-center gap-2"><Phone size={14}/> +91 80 4567 8900</div>
                    <div className="flex items-center gap-2"><Mail size={14}/> bengaluru@intraworld.in</div>
                    <div className="flex items-center gap-2"><Clock size={14}/> Mon–Sat · 10am – 9pm · Sun · 11am – 7pm</div>
                  </div>
                </div>
                <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6">
                  <h4 className="font-serif text-lg text-amber-400 mb-3">Other flagship cities</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm text-stone-300">
                    {['Mumbai · Bandra','Delhi · Khan Market','Jaipur · C-Scheme','Chennai · Nungambakkam','Hyderabad · Jubilee Hills','Pune · Koregaon Park'].map(c => (
                      <div key={c} className="flex items-center gap-1"><ChevronRight size={12} className="text-orange-700"/> {c}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Feedback */}
          <div id="feedback" className="grid md:grid-cols-5 gap-10 bg-stone-900 rounded-3xl p-8 md:p-12 border border-stone-800">
            <div className="md:col-span-2">
              <div className="text-xs uppercase tracking-widest text-orange-700 mb-2">Tell us</div>
              <h2 className="font-serif text-4xl text-amber-400 mb-4">How did we do?</h2>
              <p className="text-stone-300 leading-relaxed">Every room is a conversation. Yours matters — whether it's a shower of praise, a small detail we missed, or a wish for what we should make next. We read every note.</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex -space-x-2">
                  {['A','R','S'].map((l,i) => <div key={i} className={`w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold text-white ${i===0 ? 'bg-orange-700' : i===1 ? 'bg-orange-600' : 'bg-orange-800'}`}>{l}</div>)}
                </div>
                <div className="text-xs text-stone-500">Replies from the founding team within 48 hrs.</div>
              </div>
            </div>

            <div className="md:col-span-3">
              {feedbackSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10 animate-in fade-in zoom-in duration-500">
                  <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 size={40} className="text-emerald-700"/>
                  </div>
                  <h3 className="font-serif text-2xl text-amber-400 mb-2">Thank you, {feedback.name}.</h3>
                  <p className="text-stone-300 max-w-sm">Your note is with our team. Expect a thoughtful reply — not a template — very soon.</p>
                  <button onClick={()=>{setFeedback({name:'',email:'',rating:0,message:''}); setFeedbackSubmitted(false);}}
                    className="mt-6 text-sm text-orange-700 underline">Send another</button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-stone-500 mb-1">Name</label>
                      <input value={feedback.name} onChange={e=>setFeedback({...feedback,name:e.target.value})}
                        className="w-full px-4 py-2.5 bg-stone-950 border border-stone-800 rounded-lg focus:outline-none focus:border-orange-700 focus:bg-stone-900"/>
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-stone-500 mb-1">Email</label>
                      <input type="email" value={feedback.email} onChange={e=>setFeedback({...feedback,email:e.target.value})}
                        className="w-full px-4 py-2.5 bg-stone-950 border border-stone-800 rounded-lg focus:outline-none focus:border-orange-700 focus:bg-stone-900"/>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Rate your experience</label>
                    <div className="flex gap-1">
                      {[1,2,3,4,5].map(n => (
                        <button key={n} type="button"
                          onMouseEnter={()=>setHoverStar(n)} onMouseLeave={()=>setHoverStar(0)}
                          onClick={()=>setFeedback({...feedback,rating:n})}
                          className="transition-transform hover:scale-110">
                          <Star size={30} className={n <= (hoverStar || feedback.rating) ? 'fill-orange-700 text-orange-700' : 'text-stone-300'}/>
                        </button>
                      ))}
                      {feedback.rating > 0 && <span className="ml-2 text-sm text-stone-300 self-center">{['','Not great','Okay','Good','Lovely','Incredible'][feedback.rating]}</span>}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-stone-500 mb-1">Your message</label>
                    <textarea value={feedback.message} onChange={e=>setFeedback({...feedback,message:e.target.value})}
                      rows={5} placeholder="What stood out? What should we improve?"
                      className="w-full px-4 py-3 bg-stone-950 border border-stone-800 rounded-lg focus:outline-none focus:border-orange-700 focus:bg-stone-900 resize-none"/>
                  </div>
                  <button onClick={submitFeedback}
                    disabled={!(feedback.name && feedback.email && feedback.rating && feedback.message)}
                    className="w-full bg-orange-600 text-stone-50 py-3 rounded-lg font-medium tracking-wide hover:bg-stone-800 transition disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                    <Send size={16}/> Send feedback
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
        <Footer/>
      </div>
    );
  };

  // ─────────── Page router ───────────
  const page = {
    landing: <Landing/>,
    login:   <Login/>,
    history: <History/>,
    products:<Products/>,
    designs: <Designs/>,
    about:   <About/>,
  }[currentPage];

  return (
    <div className="font-sans text-amber-400" style={{fontFamily:'"Inter", system-ui, sans-serif'}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,400;1,9..144,500&family=Inter:wght@300;400;500;600;700&display=swap');
        .font-serif { font-family: 'Fraunces', Georgia, serif !important; }
        .font-sans  { font-family: 'Inter', system-ui, sans-serif !important; }
        body { font-family: 'Inter', system-ui, sans-serif; }
        @keyframes intra-progress {
          from { width: 0%; }
          to   { width: 100%; }
        }
      `}</style>
      {page}
      <CartDrawer/>
    </div>
  );
}
