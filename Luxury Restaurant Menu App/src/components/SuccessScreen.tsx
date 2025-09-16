import { motion } from 'motion/react';
import { GlassButton } from './GlassButton';
import { ParticleBackground } from './ParticleBackground';
import { Check, Sparkles, Clock } from 'lucide-react';

interface SuccessScreenProps {
  onNewOrder: () => void;
}

export function SuccessScreen({ onNewOrder }: SuccessScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center relative overflow-hidden px-6"
    >
      <ParticleBackground />
      
      {/* Success Content */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="text-center space-y-8 z-10 max-w-md"
      >
        {/* Success Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.5, duration: 0.8, type: "spring", bounce: 0.5 }}
          className="relative"
        >
          <div className="w-24 h-24 bg-[var(--gold)] rounded-full flex items-center justify-center mx-auto glow-gold-strong">
            <Check size={48} className="text-black" />
          </div>
          
          {/* Animated rings */}
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute inset-0 border-2 border-[var(--gold)] rounded-full"
              initial={{ scale: 1, opacity: 1 }}
              animate={{
                scale: [1, 2, 3],
                opacity: [1, 0.5, 0]
              }}
              transition={{
                duration: 2,
                delay: 0.7 + i * 0.3,
                repeat: Infinity,
                repeatDelay: 2
              }}
            />
          ))}
        </motion.div>

        {/* Success Message */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="space-y-4"
        >
          <h1 className="text-3xl gold-gradient">Order Confirmed!</h1>
          <p className="text-white/80 text-lg leading-relaxed">
            Your exquisite dining experience has been scheduled
          </p>
        </motion.div>

        {/* Order Details */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.6 }}
          className="glass-strong rounded-2xl p-6 space-y-4 glow-gold"
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Sparkles className="text-[var(--gold)]" size={20} />
            <span className="text-[var(--gold)]">Order Details</span>
          </div>
          
          <div className="space-y-3 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-white/60">Order Number</span>
              <span className="text-[var(--gold)]">#LD2024-{Math.floor(Math.random() * 1000).toString().padStart(3, '0')}</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-white/60">Estimated Time</span>
              <div className="flex items-center space-x-1 text-[var(--gold)]">
                <Clock size={14} />
                <span>35-45 minutes</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-white/60">Chef Assignment</span>
              <span className="text-white">Chef Marcus Chen</span>
            </div>
          </div>
        </motion.div>

        {/* Thank You Message */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="space-y-4"
        >
          <p className="text-white/60">
            Thank you for choosing LuxeDine AI. We're preparing your order with the utmost care and precision.
          </p>
          
          <motion.div
            animate={{
              opacity: [0.5, 1, 0.5],
              scale: [1, 1.05, 1]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-[var(--gold)] text-sm"
          >
            ✨ A confirmation has been sent to your device
          </motion.div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="space-y-4 pt-4"
        >
          <GlassButton onClick={onNewOrder} size="lg" className="w-full">
            Start New Order
          </GlassButton>
          
          <motion.p
            className="text-white/40 text-xs"
            animate={{ opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            We hope you enjoy your culinary journey
          </motion.p>
        </motion.div>
      </motion.div>

      {/* Ambient celebration effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          background: [
            'radial-gradient(600px circle at 50% 50%, rgba(212, 175, 55, 0.1), transparent)',
            'radial-gradient(800px circle at 50% 50%, rgba(212, 175, 55, 0.3), transparent)',
            'radial-gradient(600px circle at 50% 50%, rgba(212, 175, 55, 0.1), transparent)'
          ]
        }}
        transition={{ duration: 5, repeat: Infinity }}
      />
    </motion.div>
  );
}