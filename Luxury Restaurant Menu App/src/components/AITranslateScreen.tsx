import { motion } from 'motion/react';
import { GlassButton } from './GlassButton';
import { Globe, Check } from 'lucide-react';
import { useState } from 'react';

interface AITranslateScreenProps {
  onLanguageSelect: (language: string) => void;
  currentLanguage: string;
}

export function AITranslateScreen({ onLanguageSelect, currentLanguage }: AITranslateScreenProps) {
  const [selectedLanguage, setSelectedLanguage] = useState(currentLanguage);

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸', native: 'English' },
    { code: 'fr', name: 'French', flag: '🇫🇷', native: 'Français' },
    { code: 'es', name: 'Spanish', flag: '🇪🇸', native: 'Español' },
    { code: 'it', name: 'Italian', flag: '🇮🇹', native: 'Italiano' },
    { code: 'de', name: 'German', flag: '🇩🇪', native: 'Deutsch' },
    { code: 'ja', name: 'Japanese', flag: '🇯🇵', native: '日本語' },
    { code: 'ko', name: 'Korean', flag: '🇰🇷', native: '한국어' },
    { code: 'zh', name: 'Chinese', flag: '🇨🇳', native: '中文' },
    { code: 'ar', name: 'Arabic', flag: '🇸🇦', native: 'العربية' },
    { code: 'ru', name: 'Russian', flag: '🇷🇺', native: 'Русский' },
  ];

  const handleLanguageChange = (languageCode: string) => {
    setSelectedLanguage(languageCode);
    // Simulate translation processing
    setTimeout(() => {
      onLanguageSelect(languageCode);
    }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-black relative overflow-hidden pb-24"
    >
      {/* Rotating holographic globe background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            rotate: { duration: 20, repeat: Infinity, ease: "linear" },
            scale: { duration: 4, repeat: Infinity }
          }}
          className="w-96 h-96 opacity-10"
        >
          <Globe size={384} className="text-[var(--gold)]" />
        </motion.div>
      </div>

      {/* Content */}
      <div className="relative z-10 px-6 pt-16">
        {/* Header */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.div
            animate={{
              rotateY: [0, 360],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="inline-block mb-6"
          >
            <Globe size={48} className="text-[var(--gold)]" />
          </motion.div>
          
          <h1 className="text-3xl gold-gradient mb-4">AI Translation</h1>
          <p className="text-white/60 text-lg max-w-md mx-auto leading-relaxed">
            Experience our menu in your preferred language with AI-powered translations
          </p>
        </motion.div>

        {/* Language Grid */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="space-y-6"
        >
          <div className="text-center">
            <span className="text-[var(--gold)] text-sm">Select your language</span>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {languages.map((language, index) => (
              <motion.button
                key={language.code}
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.6 + index * 0.05, duration: 0.6 }}
                whileHover={{ 
                  scale: 1.02, 
                  x: 10,
                  boxShadow: "0 0 30px rgba(212, 175, 55, 0.3)"
                }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleLanguageChange(language.code)}
                className={`glass p-4 rounded-2xl transition-all duration-300 ${
                  selectedLanguage === language.code 
                    ? 'glow-gold-strong border-[var(--gold)]' 
                    : 'glow-gold hover:border-[var(--gold)]/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <motion.span 
                      className="text-3xl"
                      animate={selectedLanguage === language.code ? { scale: [1, 1.2, 1] } : {}}
                      transition={{ duration: 0.3 }}
                    >
                      {language.flag}
                    </motion.span>
                    <div className="text-left">
                      <p className="text-white text-lg">{language.name}</p>
                      <p className="text-white/60 text-sm">{language.native}</p>
                    </div>
                  </div>
                  
                  {selectedLanguage === language.code && (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      className="w-8 h-8 bg-[var(--gold)] rounded-full flex items-center justify-center"
                    >
                      <Check size={16} className="text-black" />
                    </motion.div>
                  )}
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Translation Status */}
        {selectedLanguage !== currentLanguage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-8 text-center"
          >
            <div className="glass p-6 rounded-2xl glow-gold">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="inline-block mb-4"
              >
                <Globe size={32} className="text-[var(--gold)]" />
              </motion.div>
              <p className="text-[var(--gold)] mb-2">Translating menu...</p>
              <p className="text-white/60 text-sm">AI is processing your selection</p>
              
              {/* Progress bar */}
              <motion.div
                className="w-full h-1 bg-white/20 rounded-full mt-4 overflow-hidden"
              >
                <motion.div
                  className="h-full bg-gradient-to-r from-[var(--gold)] to-[var(--gold-light)]"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1, ease: "easeInOut" }}
                />
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* Footer note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-12 text-center"
        >
          <p className="text-white/40 text-xs max-w-xs mx-auto">
            Translations are powered by advanced AI to ensure accuracy and cultural context
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}