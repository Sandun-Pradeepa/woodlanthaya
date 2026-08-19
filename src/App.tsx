/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import productsData from './data/products.json';
import { Product, CartItem, ActivePage, CurrencyConfig } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductGrid } from './components/ProductGrid';
import { ProductDetailView } from './components/ProductDetailView';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { CustomCraftStudio } from './components/CustomCraftStudio';
import { CartDrawer } from './components/CartDrawer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Testimonials } from './components/Testimonials';
//import { soundFx } from './utils/sound';

export default function App() {
  const [products] = useState<Product[]>(productsData as Product[]);
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('woodlanthaya_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currency, setCurrency] = useState<CurrencyConfig>({
    code: 'LKR',
    symbol: 'Rs.',
    rate: 1
  });
  //const [soundEnabled, setSoundEnabled] = useState(true);

  // Sync cart to local storage
  useEffect(() => {
    try {
      localStorage.setItem('woodlanthaya_cart', JSON.stringify(cart));
    } catch {
      // Ignore
    }
  }, [cart]);

  // Handle URL hash changes or browser history if needed
  useEffect(() => {
    const handlePopState = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash.startsWith('product/')) {
        const prodId = hash.replace('product/', '');
        const found = products.find((p) => p.id === prodId);
        if (found) {
          setSelectedProduct(found);
          setActivePage('product-detail');
        }
      } else if (['home', 'about', 'contact', 'custom-order'].includes(hash)) {
        setActivePage(hash as ActivePage);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [products]);

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
    setActivePage('product-detail');
    window.location.hash = `product/${product.id}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product: Product, quantity: number = 1, customNote?: string) => {
    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex(
        (item) => item.product.id === product.id && item.customEngraving === customNote
      );
      if (existingIdx > -1) {
        const updated = [...prevCart];
        updated[existingIdx].quantity += quantity;
        return updated;
      } else {
        return [...prevCart, { product, quantity, customEngraving: customNote }];
      }
    });
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleExploreClick = () => {
    if (activePage !== 'home') {
      setActivePage('home');
    }
    setTimeout(() => {
      const el = document.getElementById('crafts-catalog-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col justify-between selection:bg-amber-700 selection:text-white relative">

      {/* Dynamic Background Glassy Ambient Gradients */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-1/4 w-[600px] h-[500px] bg-amber-900/10 rounded-full blur-[140px]" />
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-amber-700/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-emerald-900/10 rounded-full blur-[140px]" />
      </div>

      {/* Main App Layout Container */}
      <div className="relative z-10 flex flex-col flex-1">

        {/* Navigation Bar */}
        <Navbar
          activePage={activePage}
          setActivePage={(page) => {
            setActivePage(page);
            window.location.hash = page;
          }}
          cartCount={totalCartCount}
          openCart={() => setIsCartOpen(true)}
          currency={currency}
          setCurrency={setCurrency}
        /*soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}*/
        />

        {/* Page Content with Framer Motion Route Transitions */}
        <main className="flex-1">
          <AnimatePresence mode="wait">
            {activePage === 'home' && (
              <motion.div
                key="home-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                {/* Hero Section */}
                <Hero
                  onExploreClick={handleExploreClick}
                  onCustomStudioClick={() => {
                    setActivePage('custom-order');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />

                {/* Product Catalog Grid */}
                <ProductGrid
                  products={products}
                  currency={currency}
                  onViewDetails={handleViewProduct}
                  onAddToCart={handleAddToCart}
                />

                {/* Testimonials */}
                <Testimonials />
              </motion.div>
            )}

            {activePage === 'product-detail' && selectedProduct && (
              <motion.div
                key={`product-detail-${selectedProduct.id}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
              >
                <ProductDetailView
                  product={selectedProduct}
                  allProducts={products}
                  currency={currency}
                  onBack={() => {
                    setActivePage('home');
                    window.location.hash = 'home';
                  }}
                  onSelectProduct={handleViewProduct}
                  onAddToCart={handleAddToCart}
                />
              </motion.div>
            )}

            {activePage === 'custom-order' && (
              <motion.div
                key="custom-order-view"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
              >
                <CustomCraftStudio />
              </motion.div>
            )}

            {activePage === 'about' && (
              <motion.div
                key="about-view"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
              >
                <AboutView />
              </motion.div>
            )}

            {activePage === 'contact' && (
              <motion.div
                key="contact-view"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
              >
                <ContactView />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Global Footer */}
        <Footer
          setActivePage={(page) => {
            setActivePage(page);
            window.location.hash = page;
          }}
        />
      </div>

      {/* Slide-out Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        currency={currency}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />

      {/* Floating Animated WhatsApp Support Launcher */}
      <FloatingWhatsApp />
    </div>
  );
}
