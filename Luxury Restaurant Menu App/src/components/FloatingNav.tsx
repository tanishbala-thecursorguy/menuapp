import { motion } from 'motion/react';
import { Home, Sparkles, Globe, ShoppingCart } from 'lucide-react';

interface FloatingNavProps {
  activeScreen: string;
  onNavigate: (screen: string) => void;
  cartCount: number;
}

export function FloatingNav({ activeScreen, onNavigate, cartCount }: FloatingNavProps) {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'ai', icon: Sparkles, label: 'AI Recs' },
    { id: 'translate', icon: Globe, label: 'Translate' },
    { id: 'cart', icon: ShoppingCart, label: 'Cart' },
  ];

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.6 }}
      className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50"
    >
      <div className="glass-strong rounded-2xl px-6 py-3 glow-gold">
        <div className="flex items-center space-x-8">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeScreen === item.id;
            
            return (
              <motion.button
                key={item.id}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate(item.id)}
                className={`relative p-3 rounded-xl transition-all duration-300 ${
                  isActive 
                    ? 'bg-[var(--gold)] text-black' 
                    : 'text-white/70 hover:text-[var(--gold)] hover:bg-white/5'
                }`}
              >
                <Icon size={20} />
                
                {item.id === 'cart' && cartCount > 0 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center"
                  >
                    <span className="text-white text-xs">{cartCount}</span>
                  </motion.div>
                )}
                
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute inset-0 bg-[var(--gold)] rounded-xl"
                    style={{ zIndex: -1 }}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}