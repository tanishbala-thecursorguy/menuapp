import { motion } from 'motion/react';
import { GlassButton } from './GlassButton';
import { Trash2, CreditCard, Star } from 'lucide-react';
import { useState } from 'react';

interface CartItem {
  id: number;
  name: string;
  price: string;
  quantity: number;
  image: string;
}

interface CheckoutScreenProps {
  cartItems: CartItem[];
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemoveItem: (id: number) => void;
  onPayment: () => void;
}

export function CheckoutScreen({ cartItems, onUpdateQuantity, onRemoveItem, onPayment }: CheckoutScreenProps) {
  const [selectedTip, setSelectedTip] = useState(18);
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = cartItems.reduce((sum, item) => sum + (parseFloat(item.price) * item.quantity), 0);
  const tipAmount = subtotal * (selectedTip / 100);
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + tipAmount + tax;

  const tipOptions = [15, 18, 20, 25];

  const handlePayment = async () => {
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      onPayment();
      setIsProcessing(false);
    }, 3000);
  };

  if (cartItems.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen flex items-center justify-center px-6"
      >
        <div className="text-center space-y-6">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <CreditCard size={64} className="text-[var(--gold)] mx-auto" />
          </motion.div>
          <h2 className="text-2xl gold-gradient">Your cart is empty</h2>
          <p className="text-white/60">Add some delicious dishes to get started</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen pb-24 px-4"
    >
      {/* Header */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="pt-16 pb-6 text-center"
      >
        <h1 className="text-2xl gold-gradient mb-2">Order Summary</h1>
        <p className="text-white/60">Review your selection</p>
      </motion.div>

      {/* Cart Items */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="space-y-4 mb-8"
      >
        {cartItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.6 + index * 0.1, duration: 0.6 }}
            className="glass rounded-2xl p-4 glow-gold"
          >
            <div className="flex items-center space-x-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div className="flex-1">
                <h3 className="text-white text-lg">{item.name}</h3>
                <p className="text-[var(--gold)]">${item.price} each</p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                    className="w-8 h-8 glass rounded-full flex items-center justify-center text-[var(--gold)]"
                  >
                    -
                  </motion.button>
                  <span className="text-white w-8 text-center">{item.quantity}</span>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                    className="w-8 h-8 glass rounded-full flex items-center justify-center text-[var(--gold)]"
                  >
                    +
                  </motion.button>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1, color: "#dc2626" }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => onRemoveItem(item.id)}
                  className="p-2 text-white/60 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={16} />
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* AI Tip Suggestions */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="glass rounded-2xl p-6 mb-6 glow-gold"
      >
        <div className="flex items-center space-x-2 mb-4">
          <Star className="text-[var(--gold)]" size={18} />
          <span className="text-[var(--gold)] text-sm">AI Tip Recommendations</span>
        </div>
        <div className="grid grid-cols-4 gap-3">
          {tipOptions.map((tip) => (
            <motion.button
              key={tip}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedTip(tip)}
              className={`p-3 rounded-xl transition-all duration-300 ${
                selectedTip === tip
                  ? 'bg-[var(--gold)] text-black'
                  : 'glass text-[var(--gold)] border-[var(--gold)]/30'
              }`}
            >
              {tip}%
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Bill Summary */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.6 }}
        className="glass-strong rounded-2xl p-6 mb-6 glow-gold-strong"
      >
        <h3 className="text-xl gold-gradient mb-4">Bill Summary</h3>
        
        <div className="space-y-3 text-white/80">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="flex justify-between"
          >
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </motion.div>
          
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="flex justify-between"
          >
            <span>Tip ({selectedTip}%)</span>
            <span>${tipAmount.toFixed(2)}</span>
          </motion.div>
          
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1.3 }}
            className="flex justify-between"
          >
            <span>Tax (8%)</span>
            <span>${tax.toFixed(2)}</span>
          </motion.div>
          
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.4, duration: 0.6 }}
            className="h-px bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent"
          />
          
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="flex justify-between text-xl gold-gradient"
          >
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Payment Button */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="mb-6"
      >
        <GlassButton
          onClick={handlePayment}
          disabled={isProcessing}
          className="w-full"
          size="lg"
        >
          {isProcessing ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="inline-block mr-2"
            >
              <CreditCard size={20} />
            </motion.div>
          ) : (
            <CreditCard size={20} className="mr-2" />
          )}
          {isProcessing ? 'Processing Payment...' : `Pay Now - $${total.toFixed(2)}`}
        </GlassButton>
      </motion.div>

      {/* Processing Animation */}
      {isProcessing && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
        >
          <div className="glass-strong rounded-2xl p-8 text-center glow-gold-strong">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 180, 360]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="mb-4"
            >
              <CreditCard size={48} className="text-[var(--gold)] mx-auto" />
            </motion.div>
            <h3 className="text-xl gold-gradient mb-2">Processing Payment</h3>
            <p className="text-white/60">Please wait...</p>
            
            <motion.div
              className="w-full h-1 bg-white/20 rounded-full mt-4 overflow-hidden"
            >
              <motion.div
                className="h-full bg-gradient-to-r from-[var(--gold)] to-[var(--gold-light)]"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 3, ease: "easeInOut" }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}