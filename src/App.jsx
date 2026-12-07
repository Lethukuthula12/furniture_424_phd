import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header, Footer } from './components';
import ScrollToTop from './components/ScrollToTop';
import CartSidebar from './components/CartSidebar';

// Import Pages
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import CollectionsPage from './pages/CollectionsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ProductPage from './pages/ProductPage';
import CollectionPage from './pages/CollectionPage';

import './styles/global.css';
import { getProducts } from './lib/api';

const CART_STORAGE_KEY = 'studio424.cart.v1';

function loadStoredCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

// Items added from a product card have no size/colour chosen: default to the first of each so the
// cart shows exactly which variant will be ordered (and matches the product page's variantKey).
function withSelectedVariant(product) {
  if (product.variantKey) return product;
  const selectedSize = product.sizes?.[0];
  const selectedColor = product.colors?.[0]?.name;
  if (!selectedSize && !selectedColor) return product;
  const price = (selectedSize && product.sizePricing?.[selectedSize]?.price) ?? product.price;
  return {
    ...product,
    price,
    selectedSize,
    selectedColor,
    variantKey: `${product.id}-${selectedColor || 'default'}-${selectedSize || 'default'}`,
  };
}

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState(loadStoredCart);
  const [srMessage, setSrMessage] = useState('');
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [productsError, setProductsError] = useState(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await getProducts();
        if (mounted) {
          setProducts(Array.isArray(data) ? data : []);
        }
      } catch (e) {
        console.error('Failed to load products:', e);
        setProductsError(e?.message || 'Failed to load products');
      } finally {
        if (mounted) setLoadingProducts(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Storage unavailable (private mode, blocked): the cart still works for this visit.
    }
  }, [cart]);

  const addToCart = (rawProduct) => {
    const product = withSelectedVariant(rawProduct);
    // Use variantKey if available, otherwise fall back to product id
    const itemKey = product.variantKey || product.id;
    const existingItem = cart.find(item => (item.variantKey || item.id) === itemKey);
    
    if (existingItem) {
      const newQty = existingItem.quantity + 1;
      setCart(cart.map(item => 
        (item.variantKey || item.id) === itemKey
          ? { ...item, quantity: newQty }
          : item
      ));
      setSrMessage(`${product.name} quantity updated to ${newQty}.`);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
      setSrMessage(`${product.name} added to cart.`);
    }
    
    setIsCartOpen(true);
  };

  const updateCart = (itemKey, quantity) => {
    if (quantity <= 0) {
      setCart(cart.filter(item => (item.variantKey || item.id) !== itemKey));
    } else {
      setCart(cart.map(item => 
        (item.variantKey || item.id) === itemKey ? { ...item, quantity } : item
      ));
    }
  };

  const removeFromCart = (itemKey) => {
    setCart(cart.filter(item => (item.variantKey || item.id) !== itemKey));
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-gray-50">
        <Header 
          cartCount={cart.reduce((total, item) => total + item.quantity, 0)}
          onCartClick={() => setIsCartOpen(true)}
        />
        
        <Routes>
          <Route path="/" element={<HomePage products={products} onAddToCart={addToCart} />} />
          <Route path="/shop" element={<ShopPage products={products} onAddToCart={addToCart} loading={loadingProducts} error={productsError} />} />
          <Route path="/product/:slug" element={<ProductPage products={products} onAddToCart={addToCart} />} />
          <Route path="/collections/:slug" element={<CollectionPage products={products} onAddToCart={addToCart} />} />
          <Route path="/collections" element={<CollectionsPage products={products} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>

        <Footer />
        {/* Screen reader announcements */}
        <div className="sr-only" aria-live="polite" aria-atomic="true" role="status">{srMessage}</div>
        
        <CartSidebar 
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cart={cart}
          onUpdateCart={updateCart}
          onRemoveFromCart={removeFromCart}
        />
      </div>
    </Router>
  );
}

export default App
