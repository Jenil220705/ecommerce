import { useState, useEffect, useCallback, useRef } from "react";

const COLORS = {
  accent: "#6C63FF",
  accentLight: "#EEEDff",
  accentDark: "#534AB7",
  black: "#0A0A0A",
  white: "#FFFFFF",
  gray50: "#F8F8F8",
  gray100: "#F0F0F0",
  gray200: "#E0E0E0",
  gray400: "#9E9E9E",
  gray600: "#616161",
  gray800: "#212121",
  success: "#22C55E",
  danger: "#EF4444",
  warning: "#F59E0B",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Serif+Display:ital@0;1&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'DM Sans', sans-serif; background: #FAFAFA; color: ${COLORS.black}; }
  
  .pc-btn {
    display: inline-flex; align-items: center; justify-content: center; gap: 6px;
    padding: 10px 22px; border-radius: 100px; font-family: 'DM Sans', sans-serif;
    font-size: 14px; font-weight: 500; cursor: pointer; border: none; transition: all 0.2s ease;
    text-decoration: none;
  }
  .pc-btn-primary { background: ${COLORS.black}; color: #fff; }
  .pc-btn-primary:hover { background: #333; transform: translateY(-1px); }
  .pc-btn-accent { background: ${COLORS.accent}; color: #fff; }
  .pc-btn-accent:hover { background: ${COLORS.accentDark}; transform: translateY(-1px); }
  .pc-btn-outline { background: transparent; color: ${COLORS.black}; border: 1.5px solid ${COLORS.gray200}; }
  .pc-btn-outline:hover { border-color: ${COLORS.black}; background: ${COLORS.gray50}; }
  .pc-btn-ghost { background: transparent; color: ${COLORS.gray600}; border: none; padding: 8px 12px; }
  .pc-btn-ghost:hover { color: ${COLORS.black}; background: ${COLORS.gray100}; border-radius: 8px; }
  .pc-btn-danger { background: ${COLORS.danger}; color: #fff; }
  .pc-btn-sm { padding: 6px 14px; font-size: 13px; }
  .pc-btn-lg { padding: 14px 32px; font-size: 15px; }
  .pc-btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none !important; }

  input[type=text], input[type=email], input[type=password], input[type=number], textarea, select {
    width: 100%; padding: 10px 14px; border: 1.5px solid ${COLORS.gray200}; border-radius: 10px;
    font-family: 'DM Sans', sans-serif; font-size: 14px; color: ${COLORS.black};
    background: #fff; outline: none; transition: border-color 0.2s;
  }
  input:focus, textarea:focus, select:focus { border-color: ${COLORS.accent}; }
  label { display: block; font-size: 13px; font-weight: 500; color: ${COLORS.gray600}; margin-bottom: 5px; }

  .pc-card {
    background: #fff; border-radius: 16px; border: 1px solid ${COLORS.gray100};
    overflow: hidden; transition: box-shadow 0.2s, transform 0.2s;
  }
  .pc-card:hover { box-shadow: 0 8px 32px rgba(0,0,0,0.08); transform: translateY(-2px); }

  .pc-badge {
    display: inline-flex; align-items: center; padding: 3px 10px; border-radius: 100px;
    font-size: 11px; font-weight: 600; letter-spacing: 0.03em; text-transform: uppercase;
  }
  .pc-badge-accent { background: ${COLORS.accentLight}; color: ${COLORS.accentDark}; }
  .pc-badge-success { background: #DCFCE7; color: #15803D; }
  .pc-badge-warning { background: #FEF9C3; color: #92400E; }
  .pc-badge-danger { background: #FEE2E2; color: #B91C1C; }

  .pc-star { color: #FBBF24; font-size: 13px; }
  .pc-star-empty { color: ${COLORS.gray200}; font-size: 13px; }

  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: ${COLORS.gray200}; border-radius: 3px; }

  @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes slideDown { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes pulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.15); } }
  .anim-fade { animation: fadeIn 0.35s ease forwards; }
  .anim-slide { animation: slideDown 0.25s ease forwards; }

  .pc-grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
  .pc-grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
  .pc-grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
  @media (max-width: 900px) { .pc-grid-4 { grid-template-columns: repeat(2, 1fr); } .pc-grid-3 { grid-template-columns: repeat(2, 1fr); } }
  @media (max-width: 600px) { .pc-grid-4, .pc-grid-3, .pc-grid-2 { grid-template-columns: 1fr; } }

  .pc-toast {
    position: fixed; bottom: 24px; right: 24px; z-index: 9999;
    background: ${COLORS.black}; color: #fff; padding: 12px 20px; border-radius: 12px;
    font-size: 14px; font-weight: 500; animation: fadeIn 0.3s ease;
    max-width: 320px; display: flex; align-items: center; gap: 10px;
  }

  .nav-link { font-size: 14px; font-weight: 500; color: ${COLORS.gray600}; text-decoration: none; cursor: pointer; transition: color 0.15s; padding: 4px 0; border-bottom: 2px solid transparent; }
  .nav-link:hover, .nav-link.active { color: ${COLORS.black}; border-bottom-color: ${COLORS.accent}; }

  .qty-btn { width: 30px; height: 30px; border-radius: 8px; border: 1.5px solid ${COLORS.gray200}; background: #fff; cursor: pointer; font-size: 16px; display: flex; align-items: center; justify-content: center; transition: all 0.15s; }
  .qty-btn:hover { border-color: ${COLORS.black}; background: ${COLORS.gray50}; }

  .rating-input span { font-size: 22px; cursor: pointer; transition: transform 0.1s; }
  .rating-input span:hover { transform: scale(1.2); }

  .product-img-thumb { width: 70px; height: 70px; object-fit: cover; border-radius: 10px; border: 2px solid transparent; cursor: pointer; transition: border-color 0.15s; }
  .product-img-thumb.active { border-color: ${COLORS.accent}; }

  .filter-chip { padding: 6px 14px; border-radius: 100px; border: 1.5px solid ${COLORS.gray200}; font-size: 13px; font-weight: 500; cursor: pointer; background: #fff; transition: all 0.15s; }
  .filter-chip:hover, .filter-chip.active { border-color: ${COLORS.accent}; color: ${COLORS.accent}; background: ${COLORS.accentLight}; }

  .wishlist-btn { background: none; border: none; cursor: pointer; font-size: 18px; transition: transform 0.15s; padding: 4px; }
  .wishlist-btn:hover { transform: scale(1.2); }

  .range-slider { -webkit-appearance: none; width: 100%; height: 4px; border-radius: 2px; background: ${COLORS.gray200}; outline: none; }
  .range-slider::-webkit-slider-thumb { -webkit-appearance: none; width: 16px; height: 16px; border-radius: 50%; background: ${COLORS.accent}; cursor: pointer; }

  .tab-bar { display: flex; border-bottom: 1px solid ${COLORS.gray100}; gap: 0; margin-bottom: 24px; }
  .tab-item { padding: 10px 20px; font-size: 14px; font-weight: 500; cursor: pointer; border-bottom: 2px solid transparent; color: ${COLORS.gray400}; transition: all 0.15s; }
  .tab-item.active { color: ${COLORS.accent}; border-bottom-color: ${COLORS.accent}; }
  .tab-item:hover { color: ${COLORS.black}; }

  .hero-bg { background: linear-gradient(135deg, #0A0A0A 0%, #1a1a2e 50%, #16213E 100%); }

  @media (max-width: 768px) {
    .hide-mobile { display: none !important; }
  }
`;

// ─── DATA ───────────────────────────────────────────────────────────────────

const CATEGORIES = ["Electronics", "Fashion", "Home & Living", "Sports", "Books", "Beauty"];

const PRODUCTS = [
  { id: 1, name: "AirPods Pro Max", category: "Electronics", price: 549, originalPrice: 649, rating: 4.8, reviews: 312, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop", description: "Premium over-ear headphones with Active Noise Cancellation and Spatial Audio for an immersive listening experience.", badge: "Bestseller", stock: 12 },
  { id: 2, name: "Minimal Desk Lamp", category: "Home & Living", price: 89, originalPrice: 120, rating: 4.6, reviews: 145, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop", description: "Sleek architectural desk lamp with adjustable brightness. Perfect for modern workspaces.", badge: "New", stock: 30 },
  { id: 3, name: "Smart Watch Series X", category: "Electronics", price: 299, originalPrice: 349, rating: 4.7, reviews: 528, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop", description: "Advanced health monitoring, GPS, and 18-hour battery life in a stunning ultra-thin design.", badge: "Hot", stock: 8 },
  { id: 4, name: "Linen Blend Shirt", category: "Fashion", price: 65, originalPrice: 90, rating: 4.4, reviews: 89, image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=400&fit=crop", description: "Breathable linen-cotton blend shirt with a relaxed cut. Versatile for any occasion.", badge: null, stock: 45 },
  { id: 5, name: "Ceramic Pour-Over Set", category: "Home & Living", price: 48, originalPrice: 60, rating: 4.9, reviews: 204, image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop", description: "Hand-crafted ceramic pour-over coffee set. Brews the perfect cup every time.", badge: "Top Rated", stock: 20 },
  { id: 6, name: "Wireless Mechanical Keyboard", category: "Electronics", price: 149, originalPrice: 179, rating: 4.5, reviews: 267, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop", description: "Compact TKL layout with hot-swappable switches. Silent but satisfying typing experience.", badge: null, stock: 15 },
  { id: 7, name: "Yoga Mat Premium", category: "Sports", price: 75, originalPrice: 95, rating: 4.7, reviews: 156, image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=400&h=400&fit=crop", description: "Non-slip natural rubber yoga mat with alignment lines. 6mm thickness for joint protection.", badge: "New", stock: 25 },
  { id: 8, name: "Minimal Backpack 20L", category: "Fashion", price: 120, originalPrice: 150, rating: 4.6, reviews: 98, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop", description: "Urban minimalist backpack with laptop compartment. Water-resistant 300D polyester.", badge: null, stock: 18 },
  { id: 9, name: "Scented Candle Set", category: "Beauty", price: 38, originalPrice: 50, rating: 4.8, reviews: 312, image: "https://images.unsplash.com/photo-1602928321679-560bb453f190?w=400&h=400&fit=crop", description: "Set of 3 hand-poured soy candles. Notes of cedarwood, amber, and sea breeze.", badge: "Sale", stock: 40 },
  { id: 10, name: "Design Thinking Book", category: "Books", price: 28, originalPrice: 35, rating: 4.9, reviews: 445, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop", description: "The definitive guide to human-centered design. Used by designers at Apple, IDEO, and Google.", badge: "Bestseller", stock: 60 },
  { id: 11, name: "Glass Water Bottle", category: "Sports", price: 32, originalPrice: 40, rating: 4.5, reviews: 178, image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop", description: "BPA-free borosilicate glass bottle with bamboo lid. 600ml capacity.", badge: null, stock: 35 },
  { id: 12, name: "Face Serum Vitamin C", category: "Beauty", price: 55, originalPrice: 70, rating: 4.7, reviews: 234, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop", description: "Brightening Vitamin C serum with hyaluronic acid. Reduces dark spots in 4 weeks.", badge: "Top Rated", stock: 22 },
];

const REVIEWS_DATA = {
  1: [
    { user: "Alex M.", rating: 5, date: "Dec 2024", text: "Absolutely incredible sound quality. The ANC is the best I've used." },
    { user: "Priya S.", rating: 4, date: "Nov 2024", text: "Great headphones, a bit heavy for long sessions but audio is 10/10." },
    { user: "James K.", rating: 5, date: "Nov 2024", text: "Worth every penny. Premium feel and crystal-clear audio." },
  ],
};

// ─── UTILITIES ───────────────────────────────────────────────────────────────

function Stars({ rating, size = 13 }) {
  return (
    <span style={{ display: "inline-flex", gap: 1 }}>
      {[1,2,3,4,5].map(i => (
        <span key={i} style={{ fontSize: size, color: i <= Math.round(rating) ? "#FBBF24" : COLORS.gray200 }}>★</span>
      ))}
    </span>
  );
}

function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}

function Toast({ message, type = "info", onClose }) {
  const icons = { success: "✓", error: "✕", info: "ℹ", cart: "🛍" };
  const colors = { success: COLORS.success, error: COLORS.danger, info: COLORS.accent, cart: COLORS.accent };
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [onClose]);
  return (
    <div className="pc-toast" style={{ borderLeft: `4px solid ${colors[type] || COLORS.accent}` }}>
      <span style={{ fontSize: 16 }}>{icons[type] || "ℹ"}</span>
      {message}
    </div>
  );
}

// ─── NAVBAR ──────────────────────────────────────────────────────────────────

function Navbar({ page, setPage, cart, wishlist, user, setUser, search, setSearch }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  return (
    <nav style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(255,255,255,0.95)", backdropFilter: "blur(12px)", borderBottom: `1px solid ${COLORS.gray100}` }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", height: 64, display: "flex", alignItems: "center", gap: 32 }}>
        {/* Logo */}
        <div onClick={() => setPage("home")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 32, height: 32, background: COLORS.black, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#fff", fontFamily: "DM Serif Display, serif", fontSize: 18, fontStyle: "italic" }}>π</span>
          </div>
          <span style={{ fontFamily: "DM Serif Display, serif", fontSize: 22, fontStyle: "italic", letterSpacing: "-0.5px" }}>PiCart</span>
        </div>

        {/* Nav Links */}
        <div className="hide-mobile" style={{ display: "flex", gap: 24, alignItems: "center" }}>
          {["home","products"].map(p => (
            <span key={p} className={`nav-link ${page === p ? "active" : ""}`} onClick={() => setPage(p)}>
              {p === "home" ? "Home" : "Shop"}
            </span>
          ))}
          {CATEGORIES.slice(0,4).map(c => (
            <span key={c} className="nav-link" onClick={() => setPage("products")} style={{ fontSize: 13 }}>
              {c}
            </span>
          ))}
        </div>

        <div style={{ flex: 1 }} />

        {/* Search */}
        {searchOpen ? (
          <div style={{ display: "flex", alignItems: "center", gap: 8, flex: 1, maxWidth: 320 }} className="anim-slide">
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." autoFocus style={{ borderRadius: 100, paddingLeft: 16 }} />
            <button className="pc-btn pc-btn-ghost pc-btn-sm" onClick={() => { setSearchOpen(false); setSearch(""); }}>✕</button>
          </div>
        ) : (
          <button className="pc-btn pc-btn-ghost" onClick={() => { setSearchOpen(true); setPage("products"); }} style={{ fontSize: 16 }}>🔍</button>
        )}

        {/* Icons */}
        <button className="pc-btn pc-btn-ghost" onClick={() => setPage("wishlist")} style={{ position: "relative", fontSize: 16 }}>
          ♡
          {wishlist.length > 0 && <span style={{ position: "absolute", top: 4, right: 4, width: 14, height: 14, background: COLORS.accent, borderRadius: "50%", fontSize: 9, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>{wishlist.length}</span>}
        </button>

        <button className="pc-btn pc-btn-ghost" onClick={() => setPage("cart")} style={{ position: "relative", fontSize: 16 }}>
          🛍
          {cart.length > 0 && <span style={{ position: "absolute", top: 4, right: 4, width: 14, height: 14, background: COLORS.accent, borderRadius: "50%", fontSize: 9, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>{cart.reduce((s,i) => s+i.qty, 0)}</span>}
        </button>

        {user ? (
          <div style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }} onClick={() => setPage("profile")}>
            <div style={{ width: 34, height: 34, borderRadius: "50%", background: COLORS.accentLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 600, color: COLORS.accent }}>
              {user.name.charAt(0).toUpperCase()}
            </div>
          </div>
        ) : (
          <button className="pc-btn pc-btn-primary pc-btn-sm" onClick={() => setPage("login")}>Sign in</button>
        )}

        <button className="pc-btn pc-btn-ghost" style={{ fontSize: 18 }} onClick={() => setMenuOpen(!menuOpen)}>☰</button>
      </div>
      {menuOpen && (
        <div className="anim-slide" style={{ background: "#fff", borderTop: `1px solid ${COLORS.gray100}`, padding: "16px 24px", display: "flex", flexDirection: "column", gap: 12 }}>
          {CATEGORIES.map(c => <span key={c} style={{ fontSize: 14, cursor: "pointer", color: COLORS.gray600 }} onClick={() => { setPage("products"); setMenuOpen(false); }}>{c}</span>)}
        </div>
      )}
    </nav>
  );
}

// ─── HOME PAGE ───────────────────────────────────────────────────────────────

function HomePage({ setPage, setSelectedProduct, addToCart, wishlist, toggleWishlist }) {
  return (
    <div className="anim-fade">
      {/* Hero */}
      <div className="hero-bg" style={{ padding: "80px 24px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 20% 50%, rgba(108,99,255,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(108,99,255,0.2) 0%, transparent 40%)" }} />
        <div style={{ position: "relative", maxWidth: 680, margin: "0 auto" }}>
          <span className="pc-badge pc-badge-accent" style={{ marginBottom: 20, display: "inline-flex" }}>New Season Arrivals</span>
          <h1 style={{ fontFamily: "DM Serif Display, serif", fontSize: "clamp(40px,7vw,72px)", color: "#fff", lineHeight: 1.1, letterSpacing: "-1px", marginBottom: 20 }}>
            Smart Shopping,<br /><em>Simplified.</em>
          </h1>
          <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 17, lineHeight: 1.7, marginBottom: 36, maxWidth: 480, margin: "0 auto 36px" }}>
            Discover a curated collection of premium products. No noise, no clutter — just the best things, elegantly presented.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="pc-btn pc-btn-accent pc-btn-lg" onClick={() => setPage("products")}>Explore Shop →</button>
            <button className="pc-btn pc-btn-outline pc-btn-lg" style={{ color: "#fff", borderColor: "rgba(255,255,255,0.3)" }}>View Lookbook</button>
          </div>
        </div>
        {/* Floating stats */}
        <div style={{ display: "flex", gap: 40, justifyContent: "center", marginTop: 56, flexWrap: "wrap" }}>
          {[["10K+", "Products"], ["98%", "Satisfaction"], ["Free", "Shipping $50+"]].map(([num, label]) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "DM Serif Display, serif", fontSize: 28, color: "#fff", fontStyle: "italic" }}>{num}</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div style={{ maxWidth: 1200, margin: "64px auto", padding: "0 24px" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 28 }}>
          <h2 style={{ fontFamily: "DM Serif Display, serif", fontSize: 32, letterSpacing: "-0.5px" }}>Shop by Category</h2>
          <span style={{ color: COLORS.gray400, fontSize: 14 }}>Browse our collections</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 14 }}>
          {CATEGORIES.map((cat, i) => {
            const emojis = { Electronics: "⚡", Fashion: "👗", "Home & Living": "🏠", Sports: "🏃", Books: "📚", Beauty: "✨" };
            const colors = ["#EEEDff","#E1F5EE","#FAECE7","#FEF9C3","#E6F1FB","#FBEAF0"];
            return (
              <div key={cat} onClick={() => setPage("products")} style={{ background: colors[i % colors.length], borderRadius: 16, padding: "22px 16px", textAlign: "center", cursor: "pointer", transition: "transform 0.2s", border: "1px solid transparent" }}
                onMouseEnter={e => e.currentTarget.style.transform = "scale(1.03)"}
                onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
              >
                <div style={{ fontSize: 28, marginBottom: 8 }}>{emojis[cat]}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.black }}>{cat}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Featured Products */}
      <div style={{ maxWidth: 1200, margin: "0 auto 80px", padding: "0 24px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
          <div>
            <h2 style={{ fontFamily: "DM Serif Display, serif", fontSize: 32, letterSpacing: "-0.5px" }}>Featured Products</h2>
            <p style={{ color: COLORS.gray400, fontSize: 14, marginTop: 4 }}>Handpicked for you</p>
          </div>
          <button className="pc-btn pc-btn-outline" onClick={() => setPage("products")}>View all →</button>
        </div>
        <div className="pc-grid-4">
          {PRODUCTS.slice(0, 8).map(p => (
            <ProductCard key={p.id} product={p} setPage={setPage} setSelectedProduct={setSelectedProduct} addToCart={addToCart} wishlist={wishlist} toggleWishlist={toggleWishlist} />
          ))}
        </div>
      </div>

      {/* Banner */}
      <div style={{ background: COLORS.black, padding: "60px 24px", textAlign: "center", margin: "0 0 80px" }}>
        <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Limited Time</p>
        <h2 style={{ fontFamily: "DM Serif Display, serif", fontSize: "clamp(28px,4vw,48px)", color: "#fff", marginBottom: 20, letterSpacing: "-0.5px" }}>Get 20% off your first order</h2>
        <p style={{ color: "rgba(255,255,255,0.6)", marginBottom: 28 }}>Use code <strong style={{ color: COLORS.accent }}>PICART20</strong> at checkout</p>
        <button className="pc-btn pc-btn-accent pc-btn-lg" onClick={() => setPage("products")}>Shop Now</button>
      </div>
    </div>
  );
}

// ─── PRODUCT CARD ────────────────────────────────────────────────────────────

function ProductCard({ product, setPage, setSelectedProduct, addToCart, wishlist, toggleWishlist }) {
  const isWished = wishlist.includes(product.id);
  const disc = Math.round((1 - product.price / product.originalPrice) * 100);
  return (
    <div className="pc-card" style={{ cursor: "pointer" }}>
      <div style={{ position: "relative", overflow: "hidden", background: COLORS.gray50 }}>
        <img src={product.image} alt={product.name} style={{ width: "100%", height: 220, objectFit: "cover", transition: "transform 0.4s", display: "block" }}
          onMouseEnter={e => e.target.style.transform = "scale(1.05)"}
          onMouseLeave={e => e.target.style.transform = "scale(1)"}
          onClick={() => { setSelectedProduct(product); setPage("product"); }}
        />
        <div style={{ position: "absolute", top: 10, left: 10, display: "flex", flexDirection: "column", gap: 6 }}>
          {product.badge && <span className="pc-badge pc-badge-accent">{product.badge}</span>}
          {disc > 0 && <span className="pc-badge" style={{ background: "#FEE2E2", color: "#B91C1C" }}>-{disc}%</span>}
        </div>
        <button className="wishlist-btn" style={{ position: "absolute", top: 8, right: 8, background: "#fff", borderRadius: "50%", width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center" }}
          onClick={e => { e.stopPropagation(); toggleWishlist(product.id); }}>
          <span style={{ color: isWished ? COLORS.danger : COLORS.gray400, fontSize: 16 }}>{isWished ? "♥" : "♡"}</span>
        </button>
      </div>
      <div style={{ padding: "14px 16px 16px" }} onClick={() => { setSelectedProduct(product); setPage("product"); }}>
        <p style={{ fontSize: 11, color: COLORS.gray400, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>{product.category}</p>
        <p style={{ fontSize: 15, fontWeight: 600, color: COLORS.black, marginBottom: 6, lineHeight: 1.3 }}>{product.name}</p>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
          <Stars rating={product.rating} />
          <span style={{ fontSize: 12, color: COLORS.gray400 }}>({product.reviews})</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
            <span style={{ fontSize: 16, fontWeight: 700, color: COLORS.black }}>{formatPrice(product.price)}</span>
            <span style={{ fontSize: 12, color: COLORS.gray400, textDecoration: "line-through" }}>{formatPrice(product.originalPrice)}</span>
          </div>
          <button className="pc-btn pc-btn-sm" style={{ background: COLORS.accent, color: "#fff", borderRadius: 8, fontSize: 12 }}
            onClick={e => { e.stopPropagation(); addToCart(product); }}>+ Cart</button>
        </div>
      </div>
    </div>
  );
}

// ─── PRODUCTS PAGE ───────────────────────────────────────────────────────────

function ProductsPage({ setPage, setSelectedProduct, addToCart, wishlist, toggleWishlist, search }) {
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(700);
  const [minRating, setMinRating] = useState(0);

  let filtered = PRODUCTS.filter(p => {
    if (category !== "All" && p.category !== category) return false;
    if (p.price > maxPrice) return false;
    if (p.rating < minRating) return false;
    if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.category.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  if (sort === "price-asc") filtered = [...filtered].sort((a,b) => a.price - b.price);
  else if (sort === "price-desc") filtered = [...filtered].sort((a,b) => b.price - a.price);
  else if (sort === "rating") filtered = [...filtered].sort((a,b) => b.rating - a.rating);
  else if (sort === "newest") filtered = [...filtered].sort((a,b) => b.id - a.id);

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px" }} className="anim-fade">
      <h1 style={{ fontFamily: "DM Serif Display, serif", fontSize: 36, marginBottom: 8, letterSpacing: "-0.5px" }}>
        {search ? `Results for "${search}"` : "All Products"}
      </h1>
      <p style={{ color: COLORS.gray400, marginBottom: 28 }}>{filtered.length} products found</p>

      {/* Filters */}
      <div style={{ background: "#fff", borderRadius: 16, border: `1px solid ${COLORS.gray100}`, padding: "20px 24px", marginBottom: 28 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "flex-end" }}>
          <div>
            <label style={{ marginBottom: 8, display: "block" }}>Category</label>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {["All", ...CATEGORIES].map(c => (
                <span key={c} className={`filter-chip ${category === c ? "active" : ""}`} onClick={() => setCategory(c)}>{c}</span>
              ))}
            </div>
          </div>
          <div style={{ minWidth: 160 }}>
            <label>Max Price: <strong>{formatPrice(maxPrice)}</strong></label>
            <input type="range" className="range-slider" min="20" max="700" step="10" value={maxPrice} onChange={e => setMaxPrice(+e.target.value)} style={{ marginTop: 8 }} />
          </div>
          <div style={{ minWidth: 140 }}>
            <label>Min Rating: <strong>{minRating}★</strong></label>
            <input type="range" className="range-slider" min="0" max="5" step="0.5" value={minRating} onChange={e => setMinRating(+e.target.value)} style={{ marginTop: 8 }} />
          </div>
          <div>
            <label>Sort by</label>
            <select value={sort} onChange={e => setSort(e.target.value)} style={{ width: "auto", marginTop: 4 }}>
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="rating">Top Rated</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>
      </div>

      <div className="pc-grid-4">
        {filtered.map(p => (
          <ProductCard key={p.id} product={p} setPage={setPage} setSelectedProduct={setSelectedProduct} addToCart={addToCart} wishlist={wishlist} toggleWishlist={toggleWishlist} />
        ))}
        {filtered.length === 0 && (
          <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "60px 0", color: COLORS.gray400 }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <p style={{ fontSize: 18, fontWeight: 500, color: COLORS.gray600 }}>No products found</p>
            <p style={{ fontSize: 14 }}>Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── PRODUCT DETAIL ──────────────────────────────────────────────────────────

function ProductDetailPage({ product, setPage, addToCart, wishlist, toggleWishlist, addToast }) {
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(product.image);
  const [tab, setTab] = useState("description");
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviews, setReviews] = useState(REVIEWS_DATA[product.id] || []);
  const isWished = wishlist.includes(product.id);
  const disc = Math.round((1 - product.price / product.originalPrice) * 100);

  // Fake extra images
  const images = [product.image, product.image + "&sat=-50", product.image + "&bri=20"];

  const submitReview = () => {
    if (!reviewText.trim()) return;
    setReviews([{ user: "You", rating: reviewRating, date: "Today", text: reviewText }, ...reviews]);
    setReviewText("");
    addToast("Review submitted!", "success");
  };

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px" }} className="anim-fade">
      <button className="pc-btn pc-btn-ghost" onClick={() => setPage("products")} style={{ marginBottom: 24 }}>← Back to Shop</button>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }}>
        {/* Images */}
        <div>
          <div style={{ background: COLORS.gray50, borderRadius: 20, overflow: "hidden", marginBottom: 12 }}>
            <img src={activeImg} alt={product.name} style={{ width: "100%", height: 460, objectFit: "cover" }} />
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            {images.map((img, i) => (
              <img key={i} src={img} alt="" className={`product-img-thumb ${activeImg === img ? "active" : ""}`} onClick={() => setActiveImg(img)} />
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            <span className="pc-badge pc-badge-accent">{product.category}</span>
            {product.badge && <span className="pc-badge" style={{ background: "#FEE2E2", color: "#B91C1C" }}>{product.badge}</span>}
            {product.stock < 15 && <span className="pc-badge pc-badge-warning">Only {product.stock} left</span>}
          </div>
          <h1 style={{ fontFamily: "DM Serif Display, serif", fontSize: 38, letterSpacing: "-0.5px", lineHeight: 1.1, marginBottom: 12 }}>{product.name}</h1>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <Stars rating={product.rating} size={16} />
            <span style={{ fontWeight: 600, fontSize: 15 }}>{product.rating}</span>
            <span style={{ color: COLORS.gray400 }}>({product.reviews} reviews)</span>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 24 }}>
            <span style={{ fontFamily: "DM Serif Display, serif", fontSize: 42, fontStyle: "italic" }}>{formatPrice(product.price)}</span>
            <span style={{ color: COLORS.gray400, textDecoration: "line-through", fontSize: 18 }}>{formatPrice(product.originalPrice)}</span>
            <span className="pc-badge" style={{ background: "#DCFCE7", color: "#15803D" }}>Save {disc}%</span>
          </div>

          {/* Qty + Cart */}
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, background: COLORS.gray50, borderRadius: 100, padding: "4px 6px" }}>
              <button className="qty-btn" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
              <span style={{ fontWeight: 600, minWidth: 20, textAlign: "center" }}>{qty}</span>
              <button className="qty-btn" onClick={() => setQty(qty + 1)}>+</button>
            </div>
            <button className="pc-btn pc-btn-primary pc-btn-lg" style={{ flex: 1 }} onClick={() => { addToCart(product, qty); }}>Add to Cart 🛍</button>
            <button className="pc-btn" style={{ width: 48, height: 48, padding: 0, background: isWished ? "#FEE2E2" : COLORS.gray50, borderRadius: 12, border: `1.5px solid ${COLORS.gray200}`, fontSize: 20 }} onClick={() => toggleWishlist(product.id)}>
              {isWished ? "♥" : "♡"}
            </button>
          </div>
          <button className="pc-btn pc-btn-accent" style={{ width: "100%", justifyContent: "center" }} onClick={() => { addToCart(product, qty); setPage("checkout"); }}>Buy Now</button>

          {/* Badges */}
          <div style={{ display: "flex", gap: 12, marginTop: 20, flexWrap: "wrap" }}>
            {["🚚 Free shipping $50+", "↩ 30-day returns", "🔒 Secure checkout"].map(t => (
              <span key={t} style={{ fontSize: 12, color: COLORS.gray600, background: COLORS.gray50, padding: "5px 12px", borderRadius: 100 }}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ marginTop: 56 }}>
        <div className="tab-bar">
          {["description","reviews","shipping"].map(t => (
            <span key={t} className={`tab-item ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>
              {t.charAt(0).toUpperCase() + t.slice(1)} {t === "reviews" && `(${reviews.length})`}
            </span>
          ))}
        </div>

        {tab === "description" && (
          <div className="anim-fade" style={{ maxWidth: 680 }}>
            <p style={{ lineHeight: 1.8, color: COLORS.gray600, fontSize: 15 }}>{product.description}</p>
            <ul style={{ marginTop: 20, listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
              {["Premium materials and build quality", "1-year manufacturer warranty", "Available in multiple variants", "Eco-friendly packaging"].map(f => (
                <li key={f} style={{ fontSize: 14, color: COLORS.gray600, display: "flex", gap: 8 }}>
                  <span style={{ color: COLORS.success }}>✓</span> {f}
                </li>
              ))}
            </ul>
          </div>
        )}

        {tab === "reviews" && (
          <div className="anim-fade">
            {/* Write review */}
            <div style={{ background: COLORS.gray50, borderRadius: 16, padding: 24, marginBottom: 28, maxWidth: 560 }}>
              <h3 style={{ fontWeight: 600, marginBottom: 16 }}>Write a Review</h3>
              <div style={{ display: "flex", gap: 4, marginBottom: 12 }} className="rating-input">
                {[1,2,3,4,5].map(s => (
                  <span key={s} onClick={() => setReviewRating(s)} style={{ fontSize: 24, cursor: "pointer", color: s <= reviewRating ? "#FBBF24" : COLORS.gray200 }}>★</span>
                ))}
              </div>
              <textarea value={reviewText} onChange={e => setReviewText(e.target.value)} placeholder="Share your experience..." rows={3} style={{ marginBottom: 12 }} />
              <button className="pc-btn pc-btn-primary" onClick={submitReview}>Submit Review</button>
            </div>
            {/* Reviews list */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {reviews.map((r, i) => (
                <div key={i} style={{ padding: "18px 20px", background: "#fff", borderRadius: 14, border: `1px solid ${COLORS.gray100}` }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                    <div style={{ width: 34, height: 34, borderRadius: "50%", background: COLORS.accentLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: COLORS.accent }}>
                      {r.user.charAt(0)}
                    </div>
                    <div>
                      <p style={{ fontWeight: 600, fontSize: 14 }}>{r.user}</p>
                      <p style={{ fontSize: 12, color: COLORS.gray400 }}>{r.date}</p>
                    </div>
                    <div style={{ marginLeft: "auto" }}><Stars rating={r.rating} /></div>
                  </div>
                  <p style={{ fontSize: 14, color: COLORS.gray600, lineHeight: 1.6 }}>{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "shipping" && (
          <div className="anim-fade" style={{ maxWidth: 600 }}>
            {[["Standard Shipping", "Free on orders $50+", "5-7 business days"], ["Express Shipping", "$9.99", "2-3 business days"], ["Overnight", "$19.99", "Next business day"], ["International", "From $14.99", "7-14 business days"]].map(([t,p,d]) => (
              <div key={t} style={{ display: "flex", justifyContent: "space-between", padding: "16px 0", borderBottom: `1px solid ${COLORS.gray100}`, alignItems: "center" }}>
                <div><p style={{ fontWeight: 500 }}>{t}</p><p style={{ fontSize: 13, color: COLORS.gray400 }}>{d}</p></div>
                <span style={{ fontWeight: 600, color: p.startsWith("Free") ? COLORS.success : COLORS.black }}>{p}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Related */}
      <div style={{ marginTop: 56 }}>
        <h2 style={{ fontFamily: "DM Serif Display, serif", fontSize: 28, marginBottom: 24 }}>You Might Also Like</h2>
        <div className="pc-grid-4">
          {PRODUCTS.filter(p => p.id !== product.id && p.category === product.category).slice(0,4).map(p => (
            <ProductCard key={p.id} product={p} setPage={setPage} setSelectedProduct={prod => { setPage("product"); window.scrollTo(0,0); }} addToCart={addToCart} wishlist={wishlist} toggleWishlist={toggleWishlist} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── CART PAGE ───────────────────────────────────────────────────────────────

function CartPage({ cart, setCart, setPage }) {
  const updateQty = (id, delta) => setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i));
  const remove = id => setCart(prev => prev.filter(i => i.id !== id));
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal > 50 ? 0 : 5.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (cart.length === 0) return (
    <div style={{ maxWidth: 600, margin: "80px auto", textAlign: "center", padding: "0 24px" }} className="anim-fade">
      <div style={{ fontSize: 72, marginBottom: 20 }}>🛍</div>
      <h2 style={{ fontFamily: "DM Serif Display, serif", fontSize: 32, marginBottom: 12 }}>Your cart is empty</h2>
      <p style={{ color: COLORS.gray400, marginBottom: 28 }}>Add some products to get started</p>
      <button className="pc-btn pc-btn-primary pc-btn-lg" onClick={() => setPage("products")}>Start Shopping</button>
    </div>
  );

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 24px" }} className="anim-fade">
      <h1 style={{ fontFamily: "DM Serif Display, serif", fontSize: 36, marginBottom: 32 }}>Shopping Cart ({cart.reduce((s,i) => s+i.qty, 0)} items)</h1>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 32, alignItems: "start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {cart.map(item => (
            <div key={item.id} style={{ background: "#fff", borderRadius: 16, border: `1px solid ${COLORS.gray100}`, padding: 16, display: "flex", gap: 16, alignItems: "center" }}>
              <img src={item.image} alt={item.name} style={{ width: 88, height: 88, objectFit: "cover", borderRadius: 12 }} />
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 12, color: COLORS.gray400, marginBottom: 2 }}>{item.category}</p>
                <p style={{ fontWeight: 600, marginBottom: 4 }}>{item.name}</p>
                <p style={{ fontWeight: 700, color: COLORS.accent }}>{formatPrice(item.price)}</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, background: COLORS.gray50, borderRadius: 100, padding: "4px 6px" }}>
                <button className="qty-btn" onClick={() => updateQty(item.id, -1)}>−</button>
                <span style={{ fontWeight: 600, minWidth: 20, textAlign: "center" }}>{item.qty}</span>
                <button className="qty-btn" onClick={() => updateQty(item.id, 1)}>+</button>
              </div>
              <p style={{ fontWeight: 700, minWidth: 70, textAlign: "right" }}>{formatPrice(item.price * item.qty)}</p>
              <button onClick={() => remove(item.id)} style={{ background: "none", border: "none", color: COLORS.gray400, cursor: "pointer", fontSize: 18, padding: "4px 8px", borderRadius: 8 }} 
                onMouseEnter={e => e.target.style.color = COLORS.danger}
                onMouseLeave={e => e.target.style.color = COLORS.gray400}>✕</button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div style={{ background: "#fff", borderRadius: 20, border: `1px solid ${COLORS.gray100}`, padding: 24, position: "sticky", top: 80 }}>
          <h2 style={{ fontWeight: 700, marginBottom: 20, fontSize: 18 }}>Order Summary</h2>
          {[["Subtotal", subtotal], ["Shipping", shipping], ["Tax (8%)", tax]].map(([l, v]) => (
            <div key={l} style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, fontSize: 14 }}>
              <span style={{ color: COLORS.gray600 }}>{l}</span>
              <span style={{ fontWeight: 500 }}>{l === "Shipping" && v === 0 ? <span style={{ color: COLORS.success }}>Free</span> : formatPrice(v)}</span>
            </div>
          ))}
          <div style={{ borderTop: `2px solid ${COLORS.black}`, marginTop: 14, paddingTop: 14, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ fontWeight: 700, fontSize: 16 }}>Total</span>
            <span style={{ fontFamily: "DM Serif Display, serif", fontSize: 28, fontStyle: "italic" }}>{formatPrice(total)}</span>
          </div>
          {shipping > 0 && <p style={{ fontSize: 12, color: COLORS.gray400, marginTop: 8 }}>Add {formatPrice(50 - subtotal)} more for free shipping</p>}
          <button className="pc-btn pc-btn-accent" style={{ width: "100%", justifyContent: "center", marginTop: 20, padding: "14px" }} onClick={() => setPage("checkout")}>
            Proceed to Checkout →
          </button>
          <button className="pc-btn pc-btn-outline" style={{ width: "100%", justifyContent: "center", marginTop: 10 }} onClick={() => setPage("products")}>
            Continue Shopping
          </button>
          <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 16 }}>
            {["💳","🏦","₹"].map(icon => <span key={icon} style={{ fontSize: 20 }}>{icon}</span>)}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── CHECKOUT PAGE ────────────────────────────────────────────────────────────

function CheckoutPage({ cart, setCart, setPage, addToast, user, orders, setOrders }) {
  const [step, setStep] = useState(1);
  const [payMethod, setPayMethod] = useState("card");
  const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "", phone: "", address: "", city: "", pincode: "", state: "", cardNum: "", expiry: "", cvv: "", upi: "" });
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const total = subtotal + (subtotal > 50 ? 0 : 5.99) + subtotal * 0.08;
  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const placeOrder = () => {
    const order = { id: "PC" + Math.random().toString(36).slice(2,8).toUpperCase(), items: [...cart], total, date: new Date().toLocaleDateString(), status: "Confirmed", address: form.address + ", " + form.city };
    setOrders(prev => [order, ...prev]);
    setCart([]);
    setStep(3);
  };

  if (step === 3) return (
    <div style={{ maxWidth: 540, margin: "80px auto", textAlign: "center", padding: "0 24px" }} className="anim-fade">
      <div style={{ width: 80, height: 80, borderRadius: "50%", background: "#DCFCE7", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, margin: "0 auto 24px" }}>✓</div>
      <h2 style={{ fontFamily: "DM Serif Display, serif", fontSize: 36, marginBottom: 12 }}>Order Placed!</h2>
      <p style={{ color: COLORS.gray400, marginBottom: 8 }}>Your order has been confirmed.</p>
      <p style={{ color: COLORS.gray600, fontWeight: 600, marginBottom: 28 }}>Order #{orders[0]?.id}</p>
      <p style={{ fontSize: 14, color: COLORS.gray400, marginBottom: 32 }}>We've sent a confirmation to {form.email}. Estimated delivery: 3-5 business days.</p>
      <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
        <button className="pc-btn pc-btn-primary" onClick={() => setPage("profile")}>Track Order</button>
        <button className="pc-btn pc-btn-outline" onClick={() => setPage("products")}>Continue Shopping</button>
      </div>
    </div>
  );

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: "40px 24px" }} className="anim-fade">
      <h1 style={{ fontFamily: "DM Serif Display, serif", fontSize: 36, marginBottom: 8 }}>Checkout</h1>

      {/* Progress */}
      <div style={{ display: "flex", gap: 0, marginBottom: 36 }}>
        {["Shipping", "Payment", "Review"].map((s, i) => (
          <div key={s} style={{ display: "flex", alignItems: "center", gap: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, cursor: step > i+1 ? "pointer" : "default" }} onClick={() => step > i+1 && setStep(i+1)}>
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: step >= i+1 ? COLORS.accent : COLORS.gray200, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, transition: "background 0.2s" }}>
                {step > i+1 ? "✓" : i+1}
              </div>
              <span style={{ fontSize: 13, fontWeight: 500, color: step >= i+1 ? COLORS.black : COLORS.gray400 }}>{s}</span>
            </div>
            {i < 2 && <div style={{ width: 32, height: 2, background: step > i+1 ? COLORS.accent : COLORS.gray200, margin: "0 8px", transition: "background 0.3s" }} />}
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 28, alignItems: "start" }}>
        <div style={{ background: "#fff", borderRadius: 20, border: `1px solid ${COLORS.gray100}`, padding: 28 }}>

          {step === 1 && (
            <div className="anim-fade">
              <h2 style={{ fontWeight: 700, marginBottom: 20 }}>Shipping Address</h2>
              <div className="pc-grid-2" style={{ marginBottom: 16 }}>
                <div><label>Full Name</label><input type="text" value={form.name} onChange={e => update("name", e.target.value)} placeholder="John Doe" /></div>
                <div><label>Email</label><input type="email" value={form.email} onChange={e => update("email", e.target.value)} placeholder="you@email.com" /></div>
              </div>
              <div style={{ marginBottom: 16 }}><label>Phone</label><input type="text" value={form.phone} onChange={e => update("phone", e.target.value)} placeholder="+91 98765 43210" /></div>
              <div style={{ marginBottom: 16 }}><label>Street Address</label><input type="text" value={form.address} onChange={e => update("address", e.target.value)} placeholder="123 Main Street, Apt 4B" /></div>
              <div className="pc-grid-2" style={{ marginBottom: 20 }}>
                <div><label>City</label><input type="text" value={form.city} onChange={e => update("city", e.target.value)} placeholder="Mumbai" /></div>
                <div><label>Pincode</label><input type="text" value={form.pincode} onChange={e => update("pincode", e.target.value)} placeholder="400001" /></div>
              </div>
              <div style={{ marginBottom: 24 }}>
                <label>State</label>
                <select value={form.state} onChange={e => update("state", e.target.value)}>
                  <option value="">Select state...</option>
                  {["Maharashtra","Karnataka","Tamil Nadu","Delhi","Gujarat","Rajasthan","Uttar Pradesh","West Bengal"].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <button className="pc-btn pc-btn-accent pc-btn-lg" onClick={() => setStep(2)} disabled={!form.name || !form.email || !form.address || !form.city}>
                Continue to Payment →
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="anim-fade">
              <h2 style={{ fontWeight: 700, marginBottom: 20 }}>Payment Method</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
                {[["card","💳","Credit / Debit Card"],["upi","📱","UPI"],["cod","💵","Cash on Delivery"]].map(([val, icon, label]) => (
                  <label key={val} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", borderRadius: 12, border: `2px solid ${payMethod === val ? COLORS.accent : COLORS.gray200}`, cursor: "pointer", background: payMethod === val ? COLORS.accentLight : "#fff", transition: "all 0.15s" }}>
                    <input type="radio" value={val} checked={payMethod === val} onChange={() => setPayMethod(val)} style={{ width: "auto" }} />
                    <span style={{ fontSize: 20 }}>{icon}</span>
                    <span style={{ fontWeight: 500 }}>{label}</span>
                    {val === "cod" && <span className="pc-badge pc-badge-warning" style={{ marginLeft: "auto" }}>+₹49</span>}
                  </label>
                ))}
              </div>

              {payMethod === "card" && (
                <div className="anim-slide">
                  <div style={{ marginBottom: 14 }}><label>Card Number</label><input type="text" value={form.cardNum} onChange={e => update("cardNum", e.target.value)} placeholder="1234 5678 9012 3456" maxLength={19} /></div>
                  <div className="pc-grid-2">
                    <div><label>Expiry</label><input type="text" value={form.expiry} onChange={e => update("expiry", e.target.value)} placeholder="MM/YY" maxLength={5} /></div>
                    <div><label>CVV</label><input type="text" value={form.cvv} onChange={e => update("cvv", e.target.value)} placeholder="123" maxLength={4} /></div>
                  </div>
                </div>
              )}
              {payMethod === "upi" && (
                <div className="anim-slide">
                  <label>UPI ID</label><input type="text" value={form.upi} onChange={e => update("upi", e.target.value)} placeholder="yourname@upi" />
                </div>
              )}
              {payMethod === "cod" && (
                <p className="anim-fade" style={{ fontSize: 13, color: COLORS.gray600, padding: "10px 14px", background: COLORS.gray50, borderRadius: 10 }}>Pay in cash when your order is delivered. Extra charge of ₹49.</p>
              )}
              <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
                <button className="pc-btn pc-btn-outline" onClick={() => setStep(1)}>← Back</button>
                <button className="pc-btn pc-btn-accent pc-btn-lg" onClick={() => setStep(2.5) || setStep(3) || placeOrder()} onClick={placeOrder}>Place Order →</button>
              </div>
            </div>
          )}
        </div>

        {/* Order summary */}
        <div style={{ background: COLORS.gray50, borderRadius: 20, padding: 22 }}>
          <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Order ({cart.reduce((s,i) => s+i.qty, 0)} items)</h3>
          {cart.map(item => (
            <div key={item.id} style={{ display: "flex", gap: 10, marginBottom: 12 }}>
              <img src={item.image} alt="" style={{ width: 50, height: 50, borderRadius: 8, objectFit: "cover" }} />
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 13, fontWeight: 500, lineHeight: 1.3 }}>{item.name}</p>
                <p style={{ fontSize: 12, color: COLORS.gray400 }}>Qty: {item.qty}</p>
              </div>
              <p style={{ fontSize: 13, fontWeight: 700 }}>{formatPrice(item.price * item.qty)}</p>
            </div>
          ))}
          <div style={{ borderTop: `1px solid ${COLORS.gray200}`, marginTop: 12, paddingTop: 12 }}>
            {[["Subtotal", subtotal], ["Shipping", subtotal > 50 ? 0 : 5.99], ["Tax", subtotal * 0.08]].map(([l,v]) => (
              <div key={l} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
                <span style={{ color: COLORS.gray600 }}>{l}</span>
                <span>{l === "Shipping" && v === 0 ? "Free" : formatPrice(v)}</span>
              </div>
            ))}
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 16, marginTop: 10, paddingTop: 10, borderTop: `1.5px solid ${COLORS.black}` }}>
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── AUTH ─────────────────────────────────────────────────────────────────────

function AuthPage({ setPage, setUser, mode = "login" }) {
  const [isLogin, setIsLogin] = useState(mode === "login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const submit = () => {
    if (!form.email || !form.password) { setError("All fields are required"); return; }
    if (!isLogin && !form.name) { setError("Name is required"); return; }
    if (form.password.length < 6) { setError("Password must be at least 6 characters"); return; }
    setUser({ name: form.name || "User", email: form.email, joined: new Date().getFullYear() });
    setPage("home");
  };

  return (
    <div style={{ minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }} className="anim-fade">
      <div style={{ width: "100%", maxWidth: 420 }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{ width: 48, height: 48, background: COLORS.black, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
            <span style={{ color: "#fff", fontFamily: "DM Serif Display, serif", fontSize: 28, fontStyle: "italic" }}>π</span>
          </div>
          <h1 style={{ fontFamily: "DM Serif Display, serif", fontSize: 32 }}>{isLogin ? "Welcome back" : "Join PiCart"}</h1>
          <p style={{ color: COLORS.gray400, fontSize: 14, marginTop: 6 }}>{isLogin ? "Sign in to your account" : "Create a free account"}</p>
        </div>

        <div style={{ background: "#fff", borderRadius: 20, border: `1px solid ${COLORS.gray100}`, padding: 32 }}>
          {error && <div style={{ background: "#FEE2E2", color: "#B91C1C", padding: "10px 14px", borderRadius: 10, fontSize: 13, marginBottom: 16 }}>{error}</div>}

          {!isLogin && (
            <div style={{ marginBottom: 16 }}>
              <label>Full Name</label>
              <input type="text" value={form.name} onChange={e => update("name", e.target.value)} placeholder="John Doe" />
            </div>
          )}
          <div style={{ marginBottom: 16 }}>
            <label>Email Address</label>
            <input type="email" value={form.email} onChange={e => update("email", e.target.value)} placeholder="you@example.com" />
          </div>
          <div style={{ marginBottom: 24 }}>
            <label>Password</label>
            <input type="password" value={form.password} onChange={e => update("password", e.target.value)} placeholder="Min 6 characters" />
          </div>

          <button className="pc-btn pc-btn-primary" style={{ width: "100%", justifyContent: "center", padding: "13px" }} onClick={submit}>
            {isLogin ? "Sign In" : "Create Account"}
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "20px 0" }}>
            <div style={{ flex: 1, height: 1, background: COLORS.gray200 }} />
            <span style={{ fontSize: 12, color: COLORS.gray400 }}>or</span>
            <div style={{ flex: 1, height: 1, background: COLORS.gray200 }} />
          </div>

          <button className="pc-btn pc-btn-outline" style={{ width: "100%", justifyContent: "center", gap: 10 }} onClick={submit}>
            <span>G</span> Continue with Google
          </button>

          <p style={{ textAlign: "center", fontSize: 13, color: COLORS.gray400, marginTop: 20 }}>
            {isLogin ? "New to PiCart? " : "Already have an account? "}
            <span style={{ color: COLORS.accent, cursor: "pointer", fontWeight: 600 }} onClick={() => { setIsLogin(!isLogin); setError(""); }}>
              {isLogin ? "Create account" : "Sign in"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── PROFILE ──────────────────────────────────────────────────────────────────

function ProfilePage({ user, setUser, setPage, orders, wishlist, toggleWishlist, setSelectedProduct }) {
  const [tab, setTab] = useState("orders");
  const statusColors = { Confirmed: "success", Shipped: "accent", Delivered: "success", Cancelled: "danger" };

  if (!user) return (
    <div style={{ textAlign: "center", padding: "80px 24px" }} className="anim-fade">
      <p style={{ fontSize: 18, marginBottom: 20, color: COLORS.gray600 }}>Please sign in to view your profile</p>
      <button className="pc-btn pc-btn-primary pc-btn-lg" onClick={() => setPage("login")}>Sign In</button>
    </div>
  );

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 24px" }} className="anim-fade">
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 36 }}>
        <div style={{ width: 72, height: 72, borderRadius: "50%", background: COLORS.accentLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, fontWeight: 700, color: COLORS.accent }}>
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <h1 style={{ fontFamily: "DM Serif Display, serif", fontSize: 30 }}>{user.name}</h1>
          <p style={{ color: COLORS.gray400, fontSize: 14 }}>{user.email} · Member since {user.joined}</p>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 10 }}>
          <button className="pc-btn pc-btn-outline pc-btn-sm" onClick={() => { setUser(null); setPage("home"); }}>Sign Out</button>
        </div>
      </div>

      <div className="tab-bar">
        {["orders","wishlist","settings"].map(t => (
          <span key={t} className={`tab-item ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
            {t === "orders" && orders.length > 0 && <span style={{ marginLeft: 6, background: COLORS.accent, color: "#fff", borderRadius: "50%", width: 18, height: 18, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700 }}>{orders.length}</span>}
          </span>
        ))}
      </div>

      {tab === "orders" && (
        <div className="anim-fade">
          {orders.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 0", color: COLORS.gray400 }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>📦</div>
              <p style={{ fontSize: 18, fontWeight: 500, color: COLORS.gray600 }}>No orders yet</p>
              <button className="pc-btn pc-btn-primary" style={{ marginTop: 16 }} onClick={() => setPage("products")}>Start Shopping</button>
            </div>
          ) : orders.map(order => (
            <div key={order.id} style={{ background: "#fff", borderRadius: 16, border: `1px solid ${COLORS.gray100}`, padding: 20, marginBottom: 14 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                <div>
                  <p style={{ fontWeight: 700, fontSize: 15 }}>Order #{order.id}</p>
                  <p style={{ fontSize: 13, color: COLORS.gray400 }}>Placed on {order.date}</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <span className={`pc-badge pc-badge-${statusColors[order.status] || "accent"}`}>{order.status}</span>
                  <p style={{ fontSize: 15, fontWeight: 700, marginTop: 6 }}>{formatPrice(order.total)}</p>
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {order.items.map(item => (
                  <img key={item.id} src={item.image} alt="" style={{ width: 48, height: 48, borderRadius: 8, objectFit: "cover" }} />
                ))}
              </div>
              {order.address && <p style={{ fontSize: 12, color: COLORS.gray400, marginTop: 10 }}>📍 {order.address}</p>}
            </div>
          ))}
        </div>
      )}

      {tab === "wishlist" && (
        <div className="anim-fade">
          {wishlist.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 0", color: COLORS.gray400 }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>♡</div>
              <p style={{ fontSize: 18, fontWeight: 500, color: COLORS.gray600 }}>Your wishlist is empty</p>
              <button className="pc-btn pc-btn-primary" style={{ marginTop: 16 }} onClick={() => setPage("products")}>Discover Products</button>
            </div>
          ) : (
            <div className="pc-grid-3">
              {PRODUCTS.filter(p => wishlist.includes(p.id)).map(p => (
                <div key={p.id} className="pc-card">
                  <div style={{ position: "relative" }}>
                    <img src={p.image} alt="" style={{ width: "100%", height: 180, objectFit: "cover", cursor: "pointer" }} onClick={() => { setSelectedProduct(p); setPage("product"); }} />
                    <button className="wishlist-btn" style={{ position: "absolute", top: 8, right: 8, background: "#fff", borderRadius: "50%", width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.danger }} onClick={() => toggleWishlist(p.id)}>♥</button>
                  </div>
                  <div style={{ padding: "12px 14px" }}>
                    <p style={{ fontWeight: 600, fontSize: 14 }}>{p.name}</p>
                    <p style={{ fontWeight: 700, color: COLORS.accent, marginTop: 4 }}>{formatPrice(p.price)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === "settings" && (
        <div className="anim-fade" style={{ maxWidth: 500 }}>
          <div style={{ background: "#fff", borderRadius: 16, border: `1px solid ${COLORS.gray100}`, padding: 24 }}>
            <h3 style={{ fontWeight: 700, marginBottom: 20 }}>Account Settings</h3>
            <div style={{ marginBottom: 16 }}><label>Display Name</label><input type="text" defaultValue={user.name} /></div>
            <div style={{ marginBottom: 16 }}><label>Email</label><input type="email" defaultValue={user.email} /></div>
            <div style={{ marginBottom: 20 }}><label>New Password</label><input type="password" placeholder="Leave blank to keep current" /></div>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="pc-btn pc-btn-primary">Save Changes</button>
              <button className="pc-btn pc-btn-danger pc-btn-sm" onClick={() => { setUser(null); setPage("home"); }}>Delete Account</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── WISHLIST PAGE ─────────────────────────────────────────────────────────────

function WishlistPage({ wishlist, toggleWishlist, addToCart, setPage, setSelectedProduct }) {
  const wishedProducts = PRODUCTS.filter(p => wishlist.includes(p.id));
  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 24px" }} className="anim-fade">
      <h1 style={{ fontFamily: "DM Serif Display, serif", fontSize: 36, marginBottom: 28 }}>Wishlist ({wishedProducts.length})</h1>
      {wishedProducts.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px 0" }}>
          <div style={{ fontSize: 64, marginBottom: 20 }}>♡</div>
          <h2 style={{ fontFamily: "DM Serif Display, serif", fontSize: 28, marginBottom: 12 }}>Nothing saved yet</h2>
          <button className="pc-btn pc-btn-primary pc-btn-lg" onClick={() => setPage("products")}>Explore Products</button>
        </div>
      ) : (
        <div className="pc-grid-4">
          {wishedProducts.map(p => (
            <ProductCard key={p.id} product={p} setPage={setPage} setSelectedProduct={setSelectedProduct} addToCart={addToCart} wishlist={wishlist} toggleWishlist={toggleWishlist} />
          ))}
        </div>
      )}
    </div>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────

function Footer({ setPage }) {
  return (
    <footer style={{ background: COLORS.black, color: "rgba(255,255,255,0.7)", padding: "48px 24px 28px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 32, marginBottom: 40 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <div style={{ width: 30, height: 30, background: COLORS.accent, borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ color: "#fff", fontFamily: "DM Serif Display, serif", fontSize: 16, fontStyle: "italic" }}>π</span>
              </div>
              <span style={{ fontFamily: "DM Serif Display, serif", fontSize: 20, fontStyle: "italic", color: "#fff" }}>PiCart</span>
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.7 }}>Smart Shopping, Simplified. Your premium destination for curated products.</p>
          </div>
          {[["Shop", ["All Products","Electronics","Fashion","Home & Living","Sports"]], ["Support", ["Track Order","Returns","FAQ","Contact Us"]], ["Company", ["About","Blog","Careers","Privacy Policy"]]].map(([title, links]) => (
            <div key={title}>
              <p style={{ color: "#fff", fontWeight: 600, marginBottom: 14, fontSize: 14 }}>{title}</p>
              {links.map(l => <p key={l} style={{ fontSize: 13, marginBottom: 8, cursor: "pointer" }} onMouseEnter={e => e.target.style.color = "#fff"} onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.7)"}>{l}</p>)}
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <p style={{ fontSize: 13 }}>© 2025 PiCart. All rights reserved.</p>
          <p style={{ fontSize: 13 }}>Made with ♥ for smart shoppers</p>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ───────────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState(null);

  const addToast = useCallback((message, type = "info") => {
    setToast({ message, type, id: Date.now() });
  }, []);

  const addToCart = useCallback((product, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + qty } : i);
      return [...prev, { ...product, qty }];
    });
    addToast(`${product.name} added to cart`, "cart");
  }, [addToast]);

  const toggleWishlist = useCallback((id) => {
    setWishlist(prev => {
      const inList = prev.includes(id);
      addToast(inList ? "Removed from wishlist" : "Added to wishlist ♡", inList ? "info" : "success");
      return inList ? prev.filter(i => i !== id) : [...prev, id];
    });
  }, [addToast]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  useEffect(() => { scrollToTop(); }, [page]);

  const sharedProps = { setPage, cart, wishlist, addToCart, toggleWishlist, user, setUser, addToast, orders, setOrders };

  return (
    <>
      <style>{css}</style>
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <Navbar page={page} setPage={setPage} cart={cart} wishlist={wishlist} user={user} setUser={setUser} search={search} setSearch={setSearch} />
        <main style={{ flex: 1 }}>
          {page === "home" && <HomePage setPage={setPage} setSelectedProduct={setSelectedProduct} addToCart={addToCart} wishlist={wishlist} toggleWishlist={toggleWishlist} />}
          {page === "products" && <ProductsPage setPage={setPage} setSelectedProduct={setSelectedProduct} addToCart={addToCart} wishlist={wishlist} toggleWishlist={toggleWishlist} search={search} />}
          {page === "product" && selectedProduct && <ProductDetailPage product={selectedProduct} setPage={setPage} addToCart={addToCart} wishlist={wishlist} toggleWishlist={toggleWishlist} addToast={addToast} />}
          {page === "cart" && <CartPage cart={cart} setCart={setCart} setPage={setPage} />}
          {page === "checkout" && <CheckoutPage cart={cart} setCart={setCart} setPage={setPage} addToast={addToast} user={user} orders={orders} setOrders={setOrders} />}
          {page === "login" && <AuthPage setPage={setPage} setUser={setUser} mode="login" />}
          {page === "signup" && <AuthPage setPage={setPage} setUser={setUser} mode="signup" />}
          {page === "profile" && <ProfilePage user={user} setUser={setUser} setPage={setPage} orders={orders} wishlist={wishlist} toggleWishlist={toggleWishlist} setSelectedProduct={setSelectedProduct} />}
          {page === "wishlist" && <WishlistPage wishlist={wishlist} toggleWishlist={toggleWishlist} addToCart={addToCart} setPage={setPage} setSelectedProduct={setSelectedProduct} />}
        </main>
        <Footer setPage={setPage} />
        {toast && <Toast key={toast.id} message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </div>
    </>
  );
}
