import React, { useState, useEffect, useRef } from "react";

// Pooja's Collection - Single-file React component (Regular CSS version)
// Mobile-friendly improvements: responsive layout, collapsible filters, hamburger nav,
// touch-swipe carousel, larger tappable buttons, mobile cart bar.

export default function PoojasCollectionApp() {
  const initialProducts = [
    { id: 1, title: "Handwoven Red Banarasi Saree", category: "Sarees", price: 12999, img: "https://plus.unsplash.com/premium_photo-1670968844193-991478538cf4?q=80&w=2232&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", rating: 4.8, colors: ["Red", "Maroon"], desc: "Luxurious handwoven Banarasi saree — perfect for weddings and festivals." },
    { id: 2, title: "Pastel Chiffon Anarkali", category: "Anarkali", price: 6499, img: "https://plus.unsplash.com/premium_photo-1670968844193-991478538cf4?q=80&w=2232&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", rating: 4.6, colors: ["Sky Blue", "Peach"], desc: "Flowing chiffon Anarkali with delicate embroidery." },
    { id: 3, title: "Embroidered Silk Lehenga", category: "Lehengas", price: 21999, img: "https://images.unsplash.com/photo-1763154751542-ad31182555ec?q=80&w=1035&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", rating: 4.9, colors: ["Gold", "Ivory"], desc: "Regal silk lehenga with hand-embroidery and heavy borders." },
    { id: 4, title: "Casual Cotton Kurta Set", category: "Kurtas", price: 2499, img: "https://images.unsplash.com/photo-1730451306804-f7d3b0a3c4d5?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", rating: 4.4, colors: ["White", "Mint"], desc: "Everyday breathable cotton kurta set with easy fit." },
    { id: 5, title: "Printed Cotton Dupatta", category: "Dupattas", price: 799, img: "https://images.unsplash.com/photo-1762923634107-52d04a74c0cf?q=80&w=2081&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", rating: 4.3, colors: ["Mustard", "Teal"], desc: "Lightweight printed dupatta with traditional motifs." },
    { id: 6, title: "Bandhej Jacket", category: "Jackets", price: 3599, img: "https://images.unsplash.com/photo-1685094488656-9231107be07f?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", rating: 4.5, colors: ["Maroon", "Indigo"], desc: "Tailored ethnic jacket with Bandhej work." },
    { id: 7, title: "Jodhpuri Mojari (Handmade)", category: "Footwear", price: 1499, img: "https://images.unsplash.com/photo-1762113396386-5b1ea64ba7b4?q=80&w=1502&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", rating: 4.7, colors: ["Tan", "Gold"], desc: "Authentic handcrafted mojari made in Rajasthan." },
    { id: 8, title: "Designer Blouse — Mirror Work", category: "Blouses", price: 1999, img: "https://plus.unsplash.com/premium_photo-1710286469646-ae921a1812f5?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", rating: 4.6, colors: ["Ivory", "Rose"], desc: "Mirror-work blouse to pair with lehengas and sarees." },
  ];

  const [products] = useState(initialProducts);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [selected, setSelected] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);

  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];

  const topProducts = [...products].sort((a, b) => b.rating - a.rating).slice(0, 5);

  const [carouselIndex, setCarouselIndex] = useState(0);
  const carouselRef = useRef(null);

  // touch/swipe support for carousel
  const touchStartX = useRef(null);
  const touchDelta = useRef(0);

  useEffect(() => {
    const id = setInterval(() => {
      setCarouselIndex((i) => (i + 1) % topProducts.length);
    }, 4500);
    return () => clearInterval(id);
  }, [topProducts.length]);

  useEffect(() => {
    const track = carouselRef.current;
    if (track) track.style.transform = `translateX(-${carouselIndex * 100}%)`;
  }, [carouselIndex]);

  function onTouchStart(e) {
    touchStartX.current = e.touches ? e.touches[0].clientX : e.clientX;
    touchDelta.current = 0;
  }
  function onTouchMove(e) {
    if (touchStartX.current == null) return;
    const x = e.touches ? e.touches[0].clientX : e.clientX;
    touchDelta.current = x - touchStartX.current;
    // small drag effect (translate track slightly)
    const track = carouselRef.current;
    if (track) track.style.transform = `translateX(calc(-${carouselIndex * 100}% + ${touchDelta.current}px))`;
  }
  function onTouchEnd() {
    if (touchDelta.current > 60) prevSlide();
    else if (touchDelta.current < -60) nextSlide();
    touchStartX.current = null;
    touchDelta.current = 0;
  }

  function prevSlide() { setCarouselIndex((i) => (i - 1 + topProducts.length) % topProducts.length); }
  function nextSlide() { setCarouselIndex((i) => (i + 1) % topProducts.length); }

  function addToCart(product) {
    setCart((c) => {
      const found = c.find((x) => x.id === product.id);
      if (found) return c.map((x) => (x.id === product.id ? { ...x, qty: x.qty + 1 } : x));
      return [...c, { ...product, qty: 1 }];
    });
  }

  function removeFromCart(id) { setCart((c) => c.filter((x) => x.id !== id)); }

  function filteredProducts() {
    return products.filter((p) => {
      const matchesCategory = category === "All" || p.category === category;
      const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }

  function openProduct(product) { setSelected(product); setZoom(1); setRotation(0); }
  function closeModal() { setSelected(null); }

  const format = (n) => `₹${n.toLocaleString("en-IN")}`;

  const css = `
  :root{ --brand-1:#7b1e3a; --accent:#d4af37; --muted:#6b7280; --bg:#ffffff; --card:#fbfbfb }
  *{box-sizing:border-box}
  body{margin:0;font-family:Inter,system-ui,Segoe UI,Roboto,Helvetica,Arial}
  .pooja-app{min-height:100vh;background:var(--bg);color:#111}
  .container{max-width:1200px;margin:0 auto;padding:16px}

  /* header */
  .header{background:var(--bg);border-bottom:1px solid #eee;position:sticky;top:0;z-index:60}
  .header-inner{display:flex;justify-content:space-between;align-items:center;height:64px}
  .brand{display:flex;align-items:center;gap:12px}
  .brand .logo{width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--brand-1);color:var(--accent);font-weight:700}
  .brand h1{margin:0;font-family:Georgia,serif;font-size:18px}
  .nav{display:flex;gap:12px;align-items:center}
  .nav button{background:none;border:none;color:var(--muted);cursor:pointer;padding:6px}

  .hamburger{display:none;border:0;background:transparent;padding:8px;cursor:pointer}

  .search{display:flex;align-items:center;gap:8px}
  .search input{padding:8px 10px;border-radius:999px;border:1px solid #e5e7eb;width:180px}

  /* hero + carousel */
  .hero{background:linear-gradient(90deg,#fff,#f8fafc);padding:14px;border:1px solid #f0f0f0;border-radius:10px;margin-bottom:16px;display:flex;gap:12px;flex-wrap:wrap}
  .hero-left{flex:1;min-width:200px}
  .hero-left h2{font-family:Georgia,serif;margin:0;font-size:28px}
  .hero-left p{color:var(--muted);max-width:520px}
  .hero-cta{margin-top:12px;display:flex;gap:8px;flex-wrap:wrap}
  .btn{padding:10px 14px;border-radius:8px;border:1px solid #ddd;cursor:pointer;font-size:14px}
  .btn-primary{background:var(--brand-1);color:#fff;border-color:var(--brand-1)}

  .hero-right{flex:1;min-width:260px}
  .carousel-viewport{overflow:hidden;border-radius:10px}
  .carousel-track{display:flex;transition:transform .42s cubic-bezier(.2,.9,.2,1);gap:12px}
  .carousel-slide{min-width:100%;flex-shrink:0;padding:8px}
  .slide-card{display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:center;background:var(--card);padding:12px;border-radius:8px}
  .slide-card img{width:100%;height:180px;object-fit:cover;border-radius:6px}
  .carousel-controls{position:relative}
  .carousel-arrow{position:absolute;top:50%;transform:translateY(-50%);background:#fff;border:1px solid #eee;border-radius:999px;padding:8px;cursor:pointer}
  .arrow-left{left:6px}
  .arrow-right{right:6px}
  .indicators{display:flex;gap:8px;justify-content:center;margin-top:10px}
  .indicator{width:8px;height:8px;border-radius:50%;background:#ddd;border:none}
  .indicator.active{background:#444}

  /* layout */
  .layout{display:grid;grid-template-columns:260px 1fr;gap:12px}
  .filters{background:var(--card);padding:12px;border-radius:8px}
  .filter-group{margin-bottom:12px}
  .category-btn{padding:8px 10px;border-radius:999px;border:1px solid #e6e6e6;background:#fff;cursor:pointer;font-size:13px}
  .category-btn.active{background:#111;color:#fff;border-color:#111}

  .products-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
  .product-card{background:var(--card);padding:12px;border-radius:8px;box-shadow:0 1px 4px rgba(0,0,0,0.04);transition:transform .18s ease,box-shadow .18s ease}
  .product-card:hover{transform:translateY(-6px);box-shadow:0 8px 24px rgba(0,0,0,0.08)}
  .product-card img{width:100%;height:160px;object-fit:cover;border-radius:6px}
  .product-title{font-weight:600;margin-top:8px}
  .product-meta{color:var(--muted);font-size:13px}
  .product-actions{display:flex;gap:8px;margin-top:10px}
  .small-btn{padding:8px 10px;border-radius:8px;border:1px solid #ddd;cursor:pointer;font-size:13px}
  .small-btn.primary{background:#111;color:#fff;border-color:#111}

  /* cart */
  .cart{background:var(--card);padding:12px;border-radius:8px}
  .cart-item{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid #f0f0f0}
  .cart-item img{width:56px;height:56px;object-fit:cover;border-radius:6px}

  /* mobile cart bar */
  .mobile-cart-bar{display:none}
  .mobile-cart-bar.active{display:flex;position:fixed;left:12px;right:12px;bottom:12px;background:#111;color:#fff;padding:12px;border-radius:12px;align-items:center;justify-content:space-between;z-index:70}

  /* modal */
  .modal-backdrop{position:fixed;inset:0;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:12px;z-index:80}
  .modal{background:#fff;border-radius:10px;max-width:920px;width:100%;display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:12px}
  .modal img{max-width:100%;height:420px;object-fit:contain;border-radius:8px}

  /* footer */
  footer{color:var(--muted);margin-top:16px}

  /* responsive */
  @media (max-width: 900px){
    .layout{grid-template-columns:1fr}
    .products-grid{grid-template-columns:repeat(2,1fr)}
    .slide-card{grid-template-columns:1fr}
    .hero-left h2{font-size:22px}
  }
  @media (max-width: 560px){
    .nav{display:none}
    .hamburger{display:block}
    .search input{width:120px}
    .products-grid{grid-template-columns:1fr}
    .product-card img{height:220px}
    .hero{padding:12px}
    .hero-right{order:3;width:100%}
    .hero-left{order:1;width:100%}
    .carousel-arrow{display:none}
    .indicators{margin-bottom:6px}
    .layout{gap:8px}
    .filters{display:none}
    .mobile-cart-bar{display:flex}
  }
  `;

  return (
    <div className="pooja-app">
      <style>{css}</style>

      <header className="header">
        <div className="container header-inner">
          <div className="brand">
            <div className="logo">P</div>
            <h1>Pooja's Collection</h1>
          </div>

          <div style={{display:'flex',alignItems:'center',gap:8}}>
            <div className="nav" aria-label="Main navigation">
              <button onClick={() => setCategory("All")}>Home</button>
              {categories.slice(1,4).map((c) => (
                <button key={c} onClick={() => setCategory(c)}>{c}</button>
              ))}
            </div>

            <button className="hamburger" aria-label="Open menu" onClick={() => setMobileNavOpen((s) => !s)}>
              ☰
            </button>

            <div style={{display:'flex',alignItems:'center',gap:8}}>
              <div className="search">
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." />
              </div>
              <button className="btn" onClick={() => setMobileNavOpen(false)}>Sign in</button>
            </div>
          </div>
        </div>

        {/* mobile nav drawer */}
        {mobileNavOpen && (
          <div style={{background:'#fff',borderTop:'1px solid #eee',padding:'12px 16px'}}>
            <div style={{display:'flex',flexDirection:'column',gap:8}}>
              {categories.map((c) => (
                <button key={c} onClick={() => { setCategory(c); setMobileNavOpen(false); }} style={{textAlign:'left',padding:'10px',border:'none',background:'transparent'}}>{c}</button>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="container">
        <section className="hero">
          <div className="hero-left">
            <h2>Pooja's Collection — Rajasthani Ethnic Wear</h2>
            <p>Authentic Rajasthani craftsmanship in curated silhouettes — bandhej, leheriya, mirror-work and hand-embroidery. Professional presentation, premium quality.</p>
            <div className="hero-cta">
              <button className="btn btn-primary" onClick={() => setCategory('Sarees')}>Shop Sarees</button>
              <button className="btn" onClick={() => setCategory('Lehengas')}>Explore Collection</button>
              <button className="btn" onClick={() => setFiltersOpen((s) => !s)} style={{display:'inline-block'}}>Filters</button>
            </div>

            {/* collapsible filters for mobile */}
            {filtersOpen && (
              <div style={{marginTop:12}} className="filters">
                <div style={{marginBottom:8}}>Category</div>
                <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
                  {categories.map((cat) => (
                    <button key={cat} onClick={() => { setCategory(cat); setFiltersOpen(false); }} className={`category-btn ${category === cat ? 'active' : ''}`}>{cat}</button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="hero-right carousel-controls">
            <div className="carousel-viewport" onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd} onMouseDown={(e)=>{ /* allow desktop drag */ touchStartX.current = e.clientX; }} onMouseMove={(e)=>{/* noop */}} onMouseUp={()=>{/* noop */}}>
              <div className="carousel-track" ref={carouselRef}>
                {topProducts.map((p) => (
                  <div className="carousel-slide" key={p.id}>
                    <div className="slide-card">
                      <div>
                        <img src={p.img} alt={p.title} />
                      </div>
                      <div>
                        <div style={{color:'#6b7280',fontSize:13}}>Top pick • {p.category}</div>
                        <h3 style={{margin:'6px 0',fontSize:18}}>{p.title}</h3>
                        <div style={{color:'var(--brand-1)',fontWeight:700,fontSize:16}}>{format(p.price)}</div>
                        <p style={{color:'#374151',marginTop:8,fontSize:14}}>{p.desc}</p>
                        <div style={{marginTop:10,display:'flex',gap:8,flexWrap:'wrap'}}>
                          <button className="btn btn-primary" onClick={() => addToCart(p)}>Add to cart</button>
                          <button className="btn" onClick={() => openProduct(p)}>View details</button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button className="carousel-arrow arrow-left" onClick={prevSlide} aria-label="Previous">◀</button>
            <button className="carousel-arrow arrow-right" onClick={nextSlide} aria-label="Next">▶</button>

            <div className="indicators">
              {topProducts.map((_, i) => (
                <button key={i} className={`indicator ${i === carouselIndex ? 'active' : ''}`} onClick={() => setCarouselIndex(i)} aria-label={`Go to slide ${i+1}`} />
              ))}
            </div>
          </div>
        </section>

        <section className="layout">
          <aside className="filters" style={{display: window.innerWidth <= 560 ? 'none' : undefined}}>
            <div className="filter-group">
              <h4 style={{margin:'0 0 8px 0'}}>Filters</h4>
              <div style={{fontSize:12,color:'#6b7280'}}>Category</div>
              <div style={{marginTop:8,display:'flex',gap:8,flexWrap:'wrap'}}>
                {categories.map((cat) => (
                  <button key={cat} onClick={() => setCategory(cat)} className={`category-btn ${category === cat ? 'active' : ''}`}>{cat}</button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <div style={{fontSize:12,color:'#6b7280'}}>Price range</div>
              <div style={{marginTop:6}}>Starting from ₹499</div>
            </div>

            <div className="filter-group">
              <div style={{fontSize:12,color:'#6b7280'}}>Quick sizes</div>
              <div style={{marginTop:6,display:'flex',gap:8}}>
                {['S','M','L','XL'].map(s => (<button key={s} className="category-btn">{s}</button>))}
              </div>
            </div>
          </aside>

          <div>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
              <h3 style={{margin:0}}>Products</h3>
              <div style={{color:'#6b7280'}}>{filteredProducts().length} results</div>
            </div>

            <div className="products-grid">
              {filteredProducts().map((p) => (
                <div className="product-card" key={p.id}>
                  <div onClick={() => openProduct(p)} style={{cursor:'pointer'}}>
                    <img src={p.img} alt={p.title} />
                  </div>
                  <div className="product-title">{p.title}</div>
                  <div className="product-meta">{p.category} • {p.colors.join(', ')}</div>
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:10}}>
                    <div style={{fontWeight:700}}>{format(p.price)}</div>
                    <div className="product-actions">
                      <button className="small-btn primary" onClick={() => addToCart(p)}>Add</button>
                      <button className="small-btn" onClick={() => openProduct(p)}>View</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section style={{marginTop:12}} className="cart">
          <h4 style={{marginTop:0}}>Your Cart</h4>
          {cart.length === 0 ? (
            <div style={{color:'#6b7280'}}>Cart is empty. Add items to get started.</div>
          ) : (
            <div>
              {cart.map((c) => (
                <div className="cart-item" key={c.id}>
                  <div style={{display:'flex',gap:10,alignItems:'center'}}>
                    <img src={c.img} alt="thumb" />
                    <div>
                      <div style={{fontWeight:600}}>{c.title}</div>
                      <div style={{color:'#6b7280',fontSize:13}}>Qty: {c.qty}</div>
                    </div>
                  </div>
                  <div style={{display:'flex',gap:8,alignItems:'center'}}>
                    <div style={{fontWeight:700}}>{format(c.price * c.qty)}</div>
                    <button onClick={() => removeFromCart(c.id)} style={{background:'none',border:'none',color:'#b45309',cursor:'pointer'}}>Remove</button>
                  </div>
                </div>
              ))}

              <div style={{display:'flex',justifyContent:'space-between',paddingTop:12,borderTop:'1px solid #f3f3f3',marginTop:8}}>
                <div style={{color:'#6b7280'}}>Estimated total</div>
                <div style={{fontWeight:700}}>{format(cart.reduce((s, i) => s + i.qty * i.price, 0))}</div>
              </div>

              <div style={{marginTop:12,display:'flex',gap:8}}>
                <button className="btn" style={{background:'#111',color:'#fff'}}>Checkout</button>
                <button className="btn">Continue shopping</button>
              </div>
            </div>
          )}
        </section>

        <footer>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:12,flexWrap:'wrap'}}>
            <div>© {new Date().getFullYear()} Pooja's Collection. All rights reserved.</div>
            <div style={{display:'flex',gap:12}}>
              <a>Privacy</a>
              <a>Terms</a>
              <a>Contact</a>
            </div>
          </div>
        </footer>
      </main>

      {/* mobile cart bar */}
      <div className={`mobile-cart-bar ${cart.length ? 'active' : ''}`} role="status" aria-live="polite">
        <div style={{display:'flex',gap:10,alignItems:'center'}}>
          <div style={{width:44,height:44,background:'#fff',borderRadius:8,display:'flex',alignItems:'center',justifyContent:'center'}}>{cart.length}</div>
          <div>
            <div style={{fontSize:13}}>Cart</div>
            <div style={{fontWeight:700}}>{format(cart.reduce((s, i) => s + i.qty * i.price, 0))}</div>
          </div>
        </div>
        <div style={{display:'flex',gap:8}}>
          <button className="btn" style={{background:'#fff',color:'#111'}} onClick={() => window.scrollTo({top:document.body.scrollHeight,behavior:'smooth'})}>View Cart</button>
          <button className="btn" style={{background:'#d97706',color:'#fff'}} onClick={() => alert('Proceed to checkout (integrate gateway)')}>Checkout</button>
        </div>
      </div>

      {selected && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal">
            <div style={{display:'flex',flexDirection:'column',gap:12,alignItems:'center'}}>
              <button onClick={closeModal} style={{alignSelf:'flex-end',background:'none',border:'none',cursor:'pointer'}}>Close</button>
              <img src={selected.img} alt={selected.title} style={{transform:`scale(${zoom}) rotate(${rotation}deg)`}} />

              <div style={{width:'100%'}}>
                <div style={{display:'flex',alignItems:'center',gap:8}}>
                  <label>Zoom</label>
                  <input type="range" min={1} max={3} step={0.01} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} style={{flex:1}} />
                </div>

                <div style={{display:'flex',gap:8,marginTop:8}}>
                  <button onClick={() => setRotation((r) => r - 90)} className="btn">⟲ Rotate</button>
                  <button onClick={() => setRotation((r) => r + 90)} className="btn">⟳ Rotate</button>
                  <button onClick={() => { setRotation(0); setZoom(1); }} className="btn">Reset</button>
                </div>
              </div>
            </div>

            <div style={{padding:8}}>
              <h2 style={{marginTop:0}}>{selected.title}</h2>
              <div style={{fontWeight:700,color:'var(--brand-1)'}}>{format(selected.price)}</div>
              <div style={{color:'#6b7280'}}>{selected.rating} ★</div>

              <p style={{color:'#374151'}}>{selected.desc}</p>

              <div style={{marginTop:12,display:'flex',gap:8}}>
                <button className="btn" onClick={() => { addToCart(selected); }} style={{background:'#111',color:'#fff'}}>Add to cart</button>
                <button className="btn">Buy now</button>
              </div>

              <div style={{marginTop:12}}>
                <h4 style={{margin:0}}>Details</h4>
                <ul style={{marginTop:8}}>
                  <li>Fabric: Premium handpicked textiles</li>
                  <li>Care: Dry clean recommended</li>
                  <li>Shipping: 3-7 business days</li>
                </ul>
              </div>

              <div style={{marginTop:12}}>
                <h4 style={{margin:0}}>Share</h4>
                <div style={{display:'flex',gap:8,marginTop:8}}>
                  <button className="btn">WhatsApp</button>
                  <button className="btn">Instagram</button>
                  <button className="btn">Copy Link</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
