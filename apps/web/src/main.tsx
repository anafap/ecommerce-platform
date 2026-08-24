import { StrictMode, useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  currency: string;
  image_url: string | null;
  stock_quantity: number;
};
type CartItem = Product & { quantity: number };
function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [category, setCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  useEffect(() => {
    fetch("http://localhost:4000/api/products")
      .then((response) => response.json())
      .then(setProducts);
  }, []);
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);
  function addToCart(product: Product) {
    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.id === product.id);
      if (existingItem) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...currentCart, { ...product, quantity: 1 }];
    });
  }

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];
  const filteredProducts = useMemo(
    () =>
      products.filter(
        (product) =>
          (category === "All" || product.category === category) &&
          product.name.toLowerCase().includes(query.toLowerCase())
      ),
    [products, query, category]
  );

  return (
    <main>
      <nav>
        <span className="brand">souqly</span>
        <span className="cart">Cart ({cartCount})</span>
      </nav>
      <section className="hero">
        <p className="eyebrow">Bahrain · New collection</p>
        <h1>
          Good things,
          <br />
          <em>delivered.</em>
        </h1>
        <p>Discover thoughtful products from local and global makers.</p>
      </section>
      <section className="toolbar">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search products..."
        />
        <div className="filters">
          {categories.map((item) => (
            <button
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
              key={item}
            >
              {item}
            </button>
          ))}
        </div>
      </section>
      {selectedProduct ? (
        <section className="product-details">
          <button onClick={() => setSelectedProduct(null)}>
            ← Back to products
          </button>
          <p className="category">{selectedProduct.category}</p>
          <h2>{selectedProduct.name}</h2>
          <p>{selectedProduct.description}</p>
          <strong>
            {selectedProduct.price.toFixed(2)} {selectedProduct.currency}
          </strong>
          <p>In Stock :{selectedProduct.stock_quantity}</p>

          <button
            onClick={(event) => {
              event.stopPropagation();
              addToCart(selectedProduct);
              setSelectedProduct(null);
            }}
          >
            Add to Cart
          </button>
        </section>
      ) : (
        <section className="grid">
          {filteredProducts.map((product) => (
            <article
              className="card"
              key={product.id}
              onClick={() => setSelectedProduct(product)}
            >
              <p className="category">{product.category}</p>
              <h2>{product.name}</h2>
              <div className="card-footer">
                <strong>
                  {product.price.toFixed(2)} {product.currency}
                </strong>
                <button
                  onClick={(event) => {
                    event.stopPropagation();
                    addToCart(product);
                  }}
                >
                  Add to cart
                </button>
              </div>
            </article>
          ))}
        </section>
      )}

      <section className="cart-panel">
        <h2>Your cart</h2>
        {cart.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          <>
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <div>
                  <strong>{item.name}</strong>
                  <p>
                    {item.price.toFixed(3)} BHD x {item.quantity}
                  </p>
                </div>
                <div className="cart-actions">
                  <button
                    onClick={() =>
                      setCart((currentCart) =>
                        currentCart.map((cartItem) =>
                          cartItem.id === item.id
                            ? {
                              ...cartItem,
                              quantity: cartItem.quantity + 1,
                            }
                            : cartItem
                        )
                      )
                    }
                  >
                    +
                  </button>

                  <button
                    onClick={() =>
                      setCart((currentCart) =>
                        currentCart
                          .map((cartItem) =>
                            cartItem.id === item.id
                              ? {
                                ...cartItem,
                                quantity: cartItem.quantity - 1,
                              }
                              : cartItem
                          )
                          .filter((cartItem) => cartItem.quantity > 0)
                      )
                    }
                  >
                    −
                  </button>
                </div>
              </div>
            ))}

            <h3>Total: {cartTotal.toFixed(3)} BHD</h3>
          </>
        )}
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
