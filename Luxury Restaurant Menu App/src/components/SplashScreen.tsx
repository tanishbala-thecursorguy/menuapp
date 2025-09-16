import { motion } from 'motion/react';
import { GlassButton } from './GlassButton';
import { ParticleBackground } from './ParticleBackground';

interface SplashScreenProps {
  onEnter: () => void;
}

export function SplashScreen({ onEnter }: SplashScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 1 }}
      className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center relative overflow-hidden"
    >
      <ParticleBackground />
      
      {/* Main content */}
      <div className="text-center space-y-8 z-10 px-6">
        {/* Logo */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="space-y-4"
        >
          <motion.h1
            className="text-5xl gold-gradient tracking-wider"
            style={{
              fontFamily: 'serif',
              textShadow: '0 0 30px rgba(212, 175, 55, 0.5)'
            }}
            animate={{
              textShadow: [
                '0 0 30px rgba(212, 175, 55, 0.5)',
                '0 0 50px rgba(212, 175, 55, 0.8)',
                '0 0 30px rgba(212, 175, 55, 0.5)'
              ]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            LuxeDine
          </motion.h1>
          
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="h-0.5 bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent"
          />
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="text-xl text-[var(--gold)] tracking-widest"
          >
            AI
          </motion.p>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="text-white/80 text-lg max-w-md mx-auto leading-relaxed"
        >
          Experience culinary excellence with AI-powered recommendations
        </motion.p>

        {/* Enter button */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="pt-8"
        >
          <motion.div
            className="animate-breathe"
          >
            <GlassButton onClick={onEnter} size="lg">
              <motion.span
                animate={{
                  textShadow: [
                    '0 0 10px rgba(0, 0, 0, 0)',
                    '0 0 20px rgba(255, 255, 255, 0.5)',
                    '0 0 10px rgba(0, 0, 0, 0)'
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Enter Experience
              </motion.span>
            </GlassButton>
          </motion.div>
        </motion.div>

        {/* Ambient glow */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{
            background: [
              'radial-gradient(600px circle at 50% 50%, rgba(212, 175, 55, 0.1), transparent)',
              'radial-gradient(800px circle at 50% 50%, rgba(212, 175, 55, 0.2), transparent)',
              'radial-gradient(600px circle at 50% 50%, rgba(212, 175, 55, 0.1), transparent)'
            ]
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      </div>
    </motion.div>
  );
}