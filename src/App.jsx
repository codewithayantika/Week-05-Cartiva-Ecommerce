import { useEffect, useMemo, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import {
  Search, ShoppingBag, Heart, Menu, X, UserRound, ArrowRight, Star,
  Plus, Minus, Trash2, SlidersHorizontal, CheckCircle2, Truck, ShieldCheck,
  RotateCcw, Instagram, Facebook, Mail, ChevronDown, ShoppingCart
} from 'lucide-react'
import { products, categories } from './data/products'

const money = n => `₹${Number(n).toLocaleString('en-IN')}`
const imageUrl = (id, width = 800) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

function App() {
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('cartiva-cart') || '[]'))
  const [wishlist, setWishlist] = useState(() => JSON.parse(localStorage.getItem('cartiva-wishlist') || '[]'))
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [toast, setToast] = useState('')
  const location = useLocation()

  useEffect(() => localStorage.setItem('cartiva-cart', JSON.stringify(cart)), [cart])
  useEffect(() => localStorage.setItem('cartiva-wishlist', JSON.stringify(wishlist)), [wishlist])
  useEffect(() => { window.scrollTo(0, 0); setMobileOpen(false) }, [location.pathname])
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(''), 2400)
    return () => clearTimeout(timer)
  }, [toast])

  const addToCart = (product, qty = 1) => {
    setCart(current => {
      const found = current.find(item => item.id === product.id)
      return found
        ? current.map(item => item.id === product.id ? { ...item, qty: item.qty + qty } : item)
        : [...current, { ...product, qty }]
    })
    setToast(`${product.name} added to your bag`)
  }
  const changeQty = (id, qty) => setCart(current => current.map(item => item.id === id ? { ...item, qty: Math.max(1, qty) } : item))
  const removeFromCart = id => setCart(current => current.filter(item => item.id !== id))
  const toggleWishlist = product => {
    setWishlist(current => current.some(item => item.id === product.id)
      ? current.filter(item => item.id !== product.id)
      : [...current, product])
    setToast(wishlist.some(item => item.id === product.id) ? 'Removed from wishlist' : 'Saved to wishlist')
  }
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)

  return (
    <div className="app-shell">
      <div className="announcement">A little something special — free delivery on orders above ₹1,499</div>
      <header className="site-header">
        <button className="icon-btn mobile-menu" aria-label="Open menu" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X /> : <Menu />}</button>
        <Link to="/" className="brand" aria-label="Cartiva home">
          <span className="brand-name">cartiva<span>.</span></span>
          <span className="brand-tag">THOUGHTFUL FINDS</span>
        </Link>
        <nav className={`main-nav ${mobileOpen ? 'nav-open' : ''}`}>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/shop">Shop all</NavLink>
          <a href="/shop?category=Fashion" onClick={e => { e.preventDefault(); window.location.href = '/shop?category=Fashion' }}>Fashion</a>
          <a href="/shop?category=Home%20%26%20Living" onClick={e => { e.preventDefault(); window.location.href = '/shop?category=Home%20%26%20Living' }}>Home & living</a>
          <NavLink to="/shop">Discover</NavLink>
        </nav>
        <div className="header-actions">
          <button className="icon-btn" aria-label="Search" onClick={() => setSearchOpen(!searchOpen)}><Search /></button>
          <Link className="icon-btn wishlist-head" to="/wishlist" aria-label="Wishlist"><Heart /><span className="count-dot">{wishlist.length}</span></Link>
          <Link className="icon-btn bag-head" to="/cart" aria-label="Shopping bag"><ShoppingBag /><span className="count-dot">{cartCount}</span></Link>
        </div>
      </header>
      {searchOpen && <SearchBar onClose={() => setSearchOpen(false)} />}
      <main>
        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} wishlist={wishlist} toggleWishlist={toggleWishlist} />} />
          <Route path="/shop" element={<Shop addToCart={addToCart} wishlist={wishlist} toggleWishlist={toggleWishlist} />} />
          <Route path="/product/:id" element={<ProductDetails addToCart={addToCart} wishlist={wishlist} toggleWishlist={toggleWishlist} />} />
          <Route path="/cart" element={<Cart cart={cart} changeQty={changeQty} remove={removeFromCart} />} />
          <Route path="/wishlist" element={<Wishlist items={wishlist} addToCart={addToCart} toggleWishlist={toggleWishlist} />} />
          <Route path="/checkout" element={<Checkout cart={cart} setCart={setCart} />} />
          <Route path="/account" element={<Account />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      {toast && <div className="toast"><CheckCircle2 size={18} />{toast}</div>}
    </div>
  )
}

function SearchBar({ onClose }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  return <div className="search-panel"><form onSubmit={e => { e.preventDefault(); navigate(`/shop?search=${encodeURIComponent(query)}`); onClose() }}><Search size={19} /><input autoFocus placeholder="Search products, categories..." value={query} onChange={e => setQuery(e.target.value)} /><button className="text-btn">Search</button><button type="button" className="icon-btn" onClick={onClose}><X /></button></form></div>
}

function Home({ addToCart, wishlist, toggleWishlist }) {
  const featured = products.filter(p => [1, 2, 3, 4, 5, 7, 11, 19].includes(p.id))
  const categoryTiles = [
    ['Fashion', 'photo-1483985988355-763728e1935b'],
    ['Electronics', 'photo-1498049794561-7780e7231661'],
    ['Home & Living', 'photo-1600210492486-724fe5c67fb0'],
    ['Beauty', 'photo-1596462502278-27bfdc403348']
  ]
  return <>
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow"><span></span> THE CARTIVA EDIT</p>
        <h1>Good things.<br /><em>Thoughtfully</em> chosen.</h1>
        <p className="hero-description">Discover everyday essentials and little luxuries, all brought together in one considered collection.</p>
        <div className="hero-buttons"><Link to="/shop" className="btn btn-dark">Shop the collection <ArrowRight size={17} /></Link><Link to="/shop" className="link-arrow">Explore our edit <ArrowRight size={16} /></Link></div>
        <div className="hero-note"><span className="note-line"></span><span>CURATED FOR THE WAY YOU LIVE</span></div>
      </div>
      <div className="hero-visual">
        <img src={imageUrl('photo-1616486338812-3dadae4b4ace', 1100)} alt="Warm, elegant home interior" />
        <div className="hero-stamp"><span>THE</span><strong>GOOD<br />LIVING</strong><span>COLLECTION</span></div>
        <div className="hero-caption"><span>01 / 04</span><span>Objects for everyday living</span></div>
      </div>
    </section>
    <section className="trust-strip">
      <div><Truck /><span><b>Thoughtful delivery</b><small>On orders above ₹1,499</small></span></div>
      <div><ShieldCheck /><span><b>Quality, considered</b><small>Picked with care</small></span></div>
      <div><RotateCcw /><span><b>Easy returns</b><small>7-day return window*</small></span></div>
    </section>
    <section className="section category-section">
      <div className="section-heading"><div><p className="eyebrow">A WORLD OF GOOD THINGS</p><h2>Find your <em>something.</em></h2></div><Link to="/shop" className="link-arrow">View all categories <ArrowRight size={16} /></Link></div>
      <div className="category-grid">{categoryTiles.map(([name, img], i) => <Link to={`/shop?category=${encodeURIComponent(name)}`} className="category-tile" key={name}><img src={imageUrl(img, 650)} alt={name} /><div className="category-overlay"><span>0{i + 1}</span><h3>{name}</h3><span className="category-cta">Explore <ArrowRight size={15} /></span></div></Link>)}</div>
    </section>
    <section className="section featured-section">
      <div className="section-heading"><div><p className="eyebrow">THE CARTIVA FAVOURITES</p><h2>Good finds, <em>well loved.</em></h2></div><Link to="/shop" className="link-arrow">Shop everything <ArrowRight size={16} /></Link></div>
      <div className="product-grid">{featured.slice(0, 4).map(p => <ProductCard key={p.id} product={p} addToCart={addToCart} wishlist={wishlist} toggleWishlist={toggleWishlist} />)}</div>
    </section>
    <section className="editorial">
      <div className="editorial-image"><img src={imageUrl('photo-1600210492486-724fe5c67fb0', 1000)} alt="Calm, curated living space" /></div>
      <div className="editorial-copy"><p className="eyebrow">LESS, BUT BETTER</p><h2>Make room for<br /><em>the good things.</em></h2><p>From useful everyday pieces to thoughtful treats, Cartiva brings together things that make life feel a little more considered.</p><Link to="/shop" className="btn btn-outline">Discover the edit <ArrowRight size={16} /></Link></div>
    </section>
    <section className="newsletter"><p className="eyebrow">A NOTE FROM CARTIVA</p><h2>Good things, <em>in your inbox.</em></h2><p>New finds, thoughtful edits and a little inspiration. No clutter, ever.</p><Newsletter /></section>
  </>
}

function Newsletter() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  return <form className="newsletter-form" onSubmit={e => { e.preventDefault(); if (email.includes('@')) setDone(true) }}><input type="email" required placeholder="Your email address" value={email} onChange={e => setEmail(e.target.value)} /><button className="btn btn-dark">{done ? 'You’re on the list ✓' : 'Sign me up'}</button></form>
}

function ProductCard({ product, addToCart, wishlist, toggleWishlist }) {
  const saved = wishlist.some(item => item.id === product.id)
  return <article className="product-card">
    <div className="product-image-wrap"><Link to={`/product/${product.id}`}><img src={imageUrl(product.image, 650)} alt={product.name} loading="lazy" /></Link>
      {product.badge && <span className="product-badge">{product.badge}</span>}
      <button className={`wishlist-btn ${saved ? 'saved' : ''}`} onClick={() => toggleWishlist(product)} aria-label="Toggle wishlist"><Heart size={18} fill={saved ? 'currentColor' : 'none'} /></button>
      <button className="quick-add" onClick={() => addToCart(product)}><Plus size={16} /> Quick add</button>
    </div>
    <div className="product-info"><div className="product-meta"><span>{product.category}</span><span className="rating"><Star size={12} fill="currentColor" /> {product.rating}</span></div><Link to={`/product/${product.id}`} className="product-name">{product.name}</Link><div className="price-row"><strong>{money(product.price)}</strong>{product.oldPrice && <del>{money(product.oldPrice)}</del>}</div></div>
  </article>
}

function Shop({ addToCart, wishlist, toggleWishlist }) {
  const params = new URLSearchParams(window.location.search)
  const [category, setCategory] = useState(params.get('category') || 'All')
  const [search, setSearch] = useState(params.get('search') || '')
  const [sort, setSort] = useState('featured')
  const [page, setPage] = useState(1)
  const [showFilters, setShowFilters] = useState(false)
  const filtered = useMemo(() => {
    let list = products.filter(p => (category === 'All' || p.category === category) && (p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase())))
    if (sort === 'low') list.sort((a,b) => a.price - b.price)
    if (sort === 'high') list.sort((a,b) => b.price - a.price)
    if (sort === 'rating') list.sort((a,b) => b.rating - a.rating)
    return list
  }, [category, search, sort])
  const pages = Math.max(1, Math.ceil(filtered.length / 8))
  const visible = filtered.slice((page - 1) * 8, page * 8)
  return <section className="shop-page section">
    <div className="page-intro"><p className="eyebrow">THE COMPLETE COLLECTION</p><h1>Shop <em>everything.</em></h1><p>Considered finds for every corner of your life.</p></div>
    <div className="shop-toolbar"><button className="filter-toggle" onClick={() => setShowFilters(!showFilters)}><SlidersHorizontal size={17} /> Categories <ChevronDown size={15} /></button><div className="shop-search"><Search size={17} /><input placeholder="Find something..." value={search} onChange={e => {setSearch(e.target.value); setPage(1)}} /></div><span className="result-count">{filtered.length} products</span><select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort products"><option value="featured">Sort: Featured</option><option value="low">Price: Low to high</option><option value="high">Price: High to low</option><option value="rating">Top rated</option></select></div>
    <div className={`shop-layout ${showFilters ? 'filters-visible' : ''}`}><aside className="filters"><h3>Categories</h3>{categories.map(c => <button key={c} className={category === c ? 'active' : ''} onClick={() => {setCategory(c); setPage(1)}}>{c}<span>{c === 'All' ? products.length : products.filter(p => p.category === c).length}</span></button>)}</aside>
      <div className="shop-results">{visible.length ? <div className="product-grid">{visible.map(p => <ProductCard key={p.id} product={p} addToCart={addToCart} wishlist={wishlist} toggleWishlist={toggleWishlist} />)}</div> : <div className="empty-state"><ShoppingBag size={35}/><h3>No finds just yet</h3><p>Try another search or category.</p><button className="btn btn-dark" onClick={() => {setSearch(''); setCategory('All')}}>Clear filters</button></div>}
      {pages > 1 && <div className="pagination"><button disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button><span>{page} / {pages}</span><button disabled={page === pages} onClick={() => setPage(page + 1)}>Next</button></div>}</div>
    </div>
  </section>
}

function ProductDetails({ addToCart, wishlist, toggleWishlist }) {
  const { id } = useParams()
  const product = products.find(p => p.id === Number(id))
  const [qty, setQty] = useState(1)
  if (!product) return <NotFound />
  const saved = wishlist.some(item => item.id === product.id)
  return <section className="detail-page section"><div className="breadcrumbs"><Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / {product.category}</div><div className="detail-layout"><div className="detail-image"><img src={imageUrl(product.image, 1100)} alt={product.name} /></div><div className="detail-copy"><p className="eyebrow">{product.category.toUpperCase()} / CARTIVA EDIT</p><h1>{product.name}</h1><div className="detail-rating"><Star size={15} fill="currentColor" /> {product.rating} <span>({product.reviews} thoughtful reviews)</span></div><div className="detail-price">{money(product.price)} <del>{money(product.oldPrice)}</del></div><p className="detail-description">{product.description}</p><div className="detail-perks"><span><CheckCircle2 /> Carefully selected</span><span><Truck /> Delivery across India</span></div><div className="purchase-row"><div className="qty-control"><button onClick={() => setQty(Math.max(1, qty - 1))}><Minus size={15}/></button><span>{qty}</span><button onClick={() => setQty(qty + 1)}><Plus size={15}/></button></div><button className="btn btn-dark add-large" onClick={() => addToCart(product, qty)}>Add to bag — {money(product.price * qty)}</button><button className={`detail-heart ${saved ? 'saved' : ''}`} onClick={() => toggleWishlist(product)}><Heart fill={saved ? 'currentColor' : 'none'}/></button></div><div className="detail-note"><ShieldCheck /> Secure demo checkout · No real payment is collected</div><div className="detail-accordions"><details open><summary>Product details</summary><p>{product.description} Designed to fit seamlessly into everyday life.</p></details><details><summary>Delivery & returns</summary><p>Standard delivery estimates are shown at checkout. Demo returns policy: request a return within 7 days of delivery.</p></details></div></div></div></section>
}

function Cart({ cart, changeQty, remove }) {
  const navigate = useNavigate()
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const shipping = subtotal === 0 || subtotal >= 1499 ? 0 : 79
  return <section className="section cart-page"><div className="page-intro"><p className="eyebrow">YOUR CARTIVA BAG</p><h1>Your bag, <em>your picks.</em></h1><p>{cart.length} different items in your bag</p></div>
    {cart.length === 0 ? <div className="empty-state"><ShoppingBag size={42}/><h2>Your bag is taking a little break.</h2><p>Find something thoughtful to bring home.</p><Link to="/shop" className="btn btn-dark">Explore the collection <ArrowRight size={16}/></Link></div> :
    <div className="cart-layout"><div className="cart-items">{cart.map(item => <div className="cart-item" key={item.id}><Link to={`/product/${item.id}`}><img src={imageUrl(item.image, 300)} alt={item.name}/></Link><div className="cart-item-info"><span className="eyebrow">{item.category}</span><Link to={`/product/${item.id}`} className="cart-item-name">{item.name}</Link><strong>{money(item.price)}</strong><div className="qty-control small"><button onClick={() => changeQty(item.id, item.qty - 1)}><Minus size={13}/></button><span>{item.qty}</span><button onClick={() => changeQty(item.id, item.qty + 1)}><Plus size={13}/></button></div></div><div className="cart-item-end"><strong>{money(item.price * item.qty)}</strong><button className="remove-btn" onClick={() => remove(item.id)}><Trash2 size={16}/> Remove</button></div></div>)}</div>
    <aside className="order-summary"><h3>Order summary</h3><div><span>Subtotal</span><strong>{money(subtotal)}</strong></div><div><span>Delivery</span><strong>{shipping ? money(shipping) : 'FREE'}</strong></div><div className="summary-total"><span>Total</span><strong>{money(subtotal + shipping)}</strong></div><p className="shipping-hint">{subtotal >= 1499 ? 'You have unlocked free delivery.' : `Add ${money(1499 - subtotal)} more for free delivery.`}</p><button className="btn btn-dark checkout-btn" onClick={() => navigate('/checkout')}>Continue to checkout <ArrowRight size={16}/></button><Link to="/shop" className="continue-link">Continue shopping</Link><p className="secure-note"><ShieldCheck size={15}/> Demo checkout · No payment processed</p></aside></div>}
  </section>
}

function Wishlist({ items, addToCart, toggleWishlist }) {
  return <section className="section wishlist-page"><div className="page-intro"><p className="eyebrow">SAVED WITH LOVE</p><h1>Your <em>wishlist.</em></h1><p>A little list of things you love.</p></div>{items.length ? <div className="product-grid">{items.map(p => <ProductCard key={p.id} product={p} addToCart={addToCart} wishlist={items} toggleWishlist={toggleWishlist}/>)}</div> : <div className="empty-state"><Heart size={40}/><h2>Your wishlist is waiting.</h2><p>Save your favourite finds here for later.</p><Link to="/shop" className="btn btn-dark">Find your favourites</Link></div>}</section>
}

function Checkout({ cart, setCart }) {
  const [placed, setPlaced] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '', city: '', pincode: '' })
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0) + (cart.reduce((sum, item) => sum + item.price * item.qty, 0) >= 1499 ? 0 : 79)
  const update = e => setForm({ ...form, [e.target.name]: e.target.value })
  if (placed) return <section className="section"><div className="success-panel"><CheckCircle2 size={54}/><p className="eyebrow">ORDER PREVIEW CREATED</p><h1>Thank you, <em>{form.name.split(' ')[0]}.</em></h1><p>Your Cartiva demo order has been placed locally. No payment was taken and no real order was sent to a store.</p><Link to="/" className="btn btn-dark">Back to Cartiva</Link></div></section>
  if (!cart.length) return <section className="section empty-state"><ShoppingBag/><h2>Your bag is empty</h2><Link to="/shop" className="btn btn-dark">Shop now</Link></section>
  return <section className="section checkout-page"><div className="page-intro"><p className="eyebrow">ALMOST YOURS</p><h1>Checkout, <em>made simple.</em></h1><p>Enter your details to create a demo order.</p></div><div className="checkout-layout"><form className="checkout-form" onSubmit={e => {e.preventDefault(); setPlaced(true); setCart([])}}><h3>Delivery details</h3><div className="form-grid"><label>Full name<input name="name" required value={form.name} onChange={update} placeholder="Your name"/></label><label>Email address<input name="email" type="email" required value={form.email} onChange={update} placeholder="you@example.com"/></label><label>Phone number<input name="phone" required pattern="[0-9]{10}" value={form.phone} onChange={update} placeholder="10-digit mobile number"/></label><label>PIN code<input name="pincode" required pattern="[0-9]{6}" value={form.pincode} onChange={update} placeholder="6-digit PIN code"/></label><label className="full-field">Street address<textarea name="address" required value={form.address} onChange={update} placeholder="House number, street, area"/></label><label className="full-field">City<input name="city" required value={form.city} onChange={update} placeholder="City"/></label></div><h3>Payment method</h3><div className="payment-demo"><div><span className="radio-selected"></span><span><b>Cash on delivery (demo)</b><small>Payment selection is for project demonstration only.</small></span></div><div><span className="radio-empty"></span><span><b>Online payment (demo)</b><small>No payment gateway is connected.</small></span></div></div><button className="btn btn-dark checkout-btn">Place demo order · {money(total)} <ArrowRight size={16}/></button><p className="secure-note"><ShieldCheck size={15}/> This project does not collect or process real payments.</p></form><aside className="order-summary"><h3>Your order</h3>{cart.map(i => <div className="checkout-line" key={i.id}><span>{i.name} × {i.qty}</span><strong>{money(i.price * i.qty)}</strong></div>)}<div className="summary-total"><span>Total</span><strong>{money(total)}</strong></div></aside></div></section>
}

function Account() {
  const [mode, setMode] = useState('signin')
  const [submitted, setSubmitted] = useState(false)
  return <section className="section account-page"><div className="account-card"><p className="eyebrow">WELCOME TO CARTIVA</p><h1>{mode === 'signin' ? 'A good day to' : 'Create your'} <em>{mode === 'signin' ? 'come back.' : 'join us.'}</em></h1><p className="muted">Your favourite finds, all in one place.</p>{submitted ? <p className="inline-success"><CheckCircle2/> Demo form submitted. Real authentication is not connected.</p> : <form onSubmit={e => {e.preventDefault(); setSubmitted(true)}}>{mode === 'signup' && <label>Your name<input required placeholder="Full name"/></label>}<label>Email address<input type="email" required placeholder="you@example.com"/></label><label>Password<input type="password" required minLength="6" placeholder="At least 6 characters"/></label><button className="btn btn-dark checkout-btn">{mode === 'signin' ? 'Sign in' : 'Create account'}</button></form>}<button className="switch-mode" onClick={() => {setMode(mode === 'signin' ? 'signup' : 'signin'); setSubmitted(false)}}>{mode === 'signin' ? 'New to Cartiva? Create an account' : 'Already have an account? Sign in'}</button><p className="secure-note">Demo account UI · No credentials are stored or verified.</p></div></section>
}

function NotFound() {
  return <section className="section empty-state"><p className="eyebrow">404 / NOT FOUND</p><h1>That page wandered off.</h1><p>Let's find something lovely instead.</p><Link to="/shop" className="btn btn-dark">Explore Cartiva</Link></section>
}

function Footer() {
  return <footer className="site-footer"><div className="footer-main"><div className="footer-brand"><Link to="/" className="brand"><span className="brand-name">cartiva<span>.</span></span><span className="brand-tag">THOUGHTFUL FINDS</span></Link><p>Everyday essentials. Little luxuries.<br/>A more considered way to shop.</p><div className="socials"><a href="https://instagram.com" aria-label="Instagram"><Instagram/></a><a href="https://facebook.com" aria-label="Facebook"><Facebook/></a><a href="mailto:hello@cartiva.example" aria-label="Email"><Mail/></a></div></div><div><h4>Explore</h4><Link to="/shop">Shop all</Link><Link to="/shop">New arrivals</Link><Link to="/wishlist">Wishlist</Link></div><div><h4>Help</h4><a href="mailto:hello@cartiva.example">Contact us</a><a href="#delivery">Delivery information</a><a href="#returns">Returns & exchanges</a></div><div><h4>Your Cartiva</h4><Link to="/account">My account</Link><Link to="/cart">Shopping bag</Link><Link to="/checkout">Checkout demo</Link></div></div><div className="footer-bottom"><span>© 2026 CARTIVA. MADE FOR EVERYDAY LIVING.</span><span>Thoughtfully chosen, always.</span></div></footer>
}

export default App
