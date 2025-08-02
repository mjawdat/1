import React, { useState, useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { 
  Header, 
  CategoryCard, 
  ProductGrid, 
  WhatsAppWidget, 
  Footer,
  categories,
  products
} from "./components";

const Home = () => {
  const [cartItems, setCartItems] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleAddToCart = (product) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        return prev.map(item =>
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleToggleFavorite = (productId) => {
    setFavorites(prev => 
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    // In a real app, this would filter products or navigate to category page
    console.log('Selected category:', category);
  };

  const handleCartClick = () => {
    // In a real app, this would open cart modal or navigate to cart page
    console.log('Cart items:', cartItems);
    alert(`لديك ${cartItems.length} منتج في السلة`);
  };

  const latestProducts = products.filter(product => product.isNew);
  const allProducts = products;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        cartCount={cartItems.length} 
        onCartClick={handleCartClick}
      />
      
      {/* Hero Categories Section */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map(category => (
              <CategoryCard 
                key={category.id} 
                category={category} 
                onClick={handleCategoryClick}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Wholesale Section */}
      <section className="py-4 bg-gray-50" dir="rtl">
        <div className="container mx-auto px-4">
          <div className="flex justify-end">
            <h2 className="text-xl font-bold text-gray-800 bg-white px-4 py-2 rounded-lg shadow-sm">
              بيع بالجملة
            </h2>
          </div>
        </div>
      </section>

      {/* Latest Products */}
      <ProductGrid 
        title="أحدث المنتجات"
        products={latestProducts}
        onAddToCart={handleAddToCart}
        onToggleFavorite={handleToggleFavorite}
        favorites={favorites}
      />

      {/* All Products */}
      <ProductGrid 
        title="جميع المنتجات"
        products={allProducts}
        onAddToCart={handleAddToCart}
        onToggleFavorite={handleToggleFavorite}
        favorites={favorites}
      />

      <WhatsAppWidget />
      <Footer />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;