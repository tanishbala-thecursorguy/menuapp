import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SplashScreen } from './components/SplashScreen';
import { HomeScreen } from './components/HomeScreen';
import { DishDetailsScreen } from './components/DishDetailsScreen';
import { AITranslateScreen } from './components/AITranslateScreen';
import { CheckoutScreen } from './components/CheckoutScreen';
import { SuccessScreen } from './components/SuccessScreen';
import { FloatingNav } from './components/FloatingNav';
import { Dish } from './data/dishes';

interface CartItem extends Dish {
  quantity: number;
}

type Screen = 'splash' | 'home' | 'dish-details' | 'ai' | 'translate' | 'cart' | 'success';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [currentLanguage, setCurrentLanguage] = useState('en');

  const handleEnter = () => {
    setCurrentScreen('home');
  };

  const handleDishSelect = (dish: Dish) => {
    setSelectedDish(dish);
    setCurrentScreen('dish-details');
  };

  const handleBackToHome = () => {
    setCurrentScreen('home');
    setSelectedDish(null);
  };

  const handleAddToCart = (dish: Dish, quantity: number) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === dish.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === dish.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [...prevItems, { ...dish, quantity }];
      }
    });
    setCurrentScreen('home');
  };

  const handleUpdateQuantity = (id: number, quantity: number) => {
    if (quantity === 0) {
      handleRemoveItem(id);
      return;
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (id: number) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const handleNavigate = (screen: string) => {
    if (screen === 'home') {
      setCurrentScreen('home');
    } else if (screen === 'ai') {
      setCurrentScreen('home'); // For now, AI recommendations are on home
    } else if (screen === 'translate') {
      setCurrentScreen('translate');
    } else if (screen === 'cart') {
      setCurrentScreen('cart');
    }
  };

  const handleLanguageSelect = (language: string) => {
    setCurrentLanguage(language);
    setCurrentScreen('home');
  };

  const handlePayment = () => {
    setCurrentScreen('success');
    setCartItems([]); // Clear cart after successful payment
  };

  const handleNewOrder = () => {
    setCurrentScreen('home');
    setSelectedDish(null);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const showFloatingNav = !['splash', 'dish-details', 'success'].includes(currentScreen);

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <AnimatePresence mode="wait">
        {currentScreen === 'splash' && (
          <motion.div
            key="splash"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6 }}
          >
            <SplashScreen onEnter={handleEnter} />
          </motion.div>
        )}

        {currentScreen === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.6 }}
          >
            <HomeScreen onDishSelect={handleDishSelect} />
          </motion.div>
        )}

        {currentScreen === 'dish-details' && selectedDish && (
          <motion.div
            key="dish-details"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.6 }}
          >
            <DishDetailsScreen
              dish={selectedDish}
              onBack={handleBackToHome}
              onAddToCart={handleAddToCart}
            />
          </motion.div>
        )}

        {currentScreen === 'translate' && (
          <motion.div
            key="translate"
            initial={{ opacity: 0, rotateY: -90 }}
            animate={{ opacity: 1, rotateY: 0 }}
            exit={{ opacity: 0, rotateY: 90 }}
            transition={{ duration: 0.6 }}
          >
            <AITranslateScreen
              onLanguageSelect={handleLanguageSelect}
              currentLanguage={currentLanguage}
            />
          </motion.div>
        )}

        {currentScreen === 'cart' && (
          <motion.div
            key="cart"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.6 }}
          >
            <CheckoutScreen
              cartItems={cartItems}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
              onPayment={handlePayment}
            />
          </motion.div>
        )}

        {currentScreen === 'success' && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 0.8 }}
          >
            <SuccessScreen onNewOrder={handleNewOrder} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Navigation */}
      <AnimatePresence>
        {showFloatingNav && (
          <FloatingNav
            activeScreen={currentScreen === 'translate' ? 'translate' : currentScreen === 'cart' ? 'cart' : 'home'}
            onNavigate={handleNavigate}
            cartCount={cartCount}
          />
        )}
      </AnimatePresence>

      {/* Global ambient effects */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Gradient overlay */}
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              'radial-gradient(ellipse at 20% 80%, rgba(212, 175, 55, 0.05) 0%, transparent 50%)',
              'radial-gradient(ellipse at 80% 20%, rgba(212, 175, 55, 0.05) 0%, transparent 50%)',
              'radial-gradient(ellipse at 20% 80%, rgba(212, 175, 55, 0.05) 0%, transparent 50%)'
            ]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Subtle noise texture */}
        <div
          className="absolute inset-0 opacity-[0.015] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>
    </div>
  );
}