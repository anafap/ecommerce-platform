import { StrictMode, useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

type Product = { id: string; name: string; category: string; price: number; currency: string; emoji: string };

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    fetch('http://localhost:4000/api/products').then((response) => response.json()).then(setProducts);
  }, []);

  const categories = ['All', ...new Set(products.map((product) => product.category))];
  const filteredProducts = useMemo(() => products.filter((product) =>
    (category === 'All' || product.category === category) && product.name.toLowerCase().includes(query.toLowerCase())
  ), [products, query, category]);

  return <main>
    <nav><span className="brand">souqly</span><span className="cart">Cart ({cartCount})</span></nav>
    <section className="hero"><p className="eyebrow">Bahrain · New collection</p><h1>Good things,<br /><em>delivered.</em></h1><p>Discover thoughtful products from local and global makers.</p></section>
    <section className="toolbar"><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products..." /><div className="filters">{categories.map((item) => <button className={category === item ? 'active' : ''} onClick={() => setCategory(item)} key={item}>{item}</button>)}</div></section>
    <section className="grid">{filteredProducts.map((product) => <article className="card" key={product.id}><div className="product-image">{product.emoji}</div><p className="category">{product.category}</p><h2>{product.name}</h2><div className="card-footer"><strong>{product.price.toFixed(2)} BHD</strong><button onClick={() => setCartCount((count) => count + 1)}>Add to cart</button></div></article>)}</section>
  </main>;
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
