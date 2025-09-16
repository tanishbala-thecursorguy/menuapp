import { motion } from 'motion/react';
import { GlassButton } from './GlassButton';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowLeft, Plus, Minus, Wine, Info, Star, Clock, Users, AlertTriangle, ChefHat } from 'lucide-react';
import { useState } from 'react';
import { Dish } from '../data/dishes';

interface DishDetailsScreenProps {
  dish: Dish;
  onBack: () => void;
  onAddToCart: (dish: Dish, quantity: number) => void;
}

export function DishDetailsScreen({ dish, onBack, onAddToCart }: DishDetailsScreenProps) {
  const [quantity, setQuantity] = useState(1);

  const winePairings = [
    "2018 Château Margaux - Bordeaux",
    "2020 Dom Pérignon - Champagne",
    "2019 Opus One - Napa Valley"
  ];

  const nutritionInfo = {
    calories: "480",
    protein: "45g",
    carbs: "12g",
    fat: "28g"
  };

  const handleAddToCart = () => {
    onAddToCart(dish, quantity);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-black relative overflow-hidden"
    >
      {/* Back button */}
      <motion.button
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        onClick={onBack}
        className="fixed top-12 left-4 z-50 p-3 glass rounded-full glow-gold"
      >
        <ArrowLeft className="text-[var(--gold)]" size={20} />
      </motion.button>

      {/* Hero Image */}
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative h-[60vh] overflow-hidden"
      >
        <ImageWithFallback
          src={dish.image}
          alt={dish.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        
        {/* Floating badges */}
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="absolute top-20 right-4 flex flex-col space-y-2"
        >
          {dish.isChefSpecial && (
            <span className="px-3 py-1 bg-red-600 text-white rounded-full text-sm flex items-center space-x-1">
              <Star size={12} fill="currentColor" />
              <span>Chef's Special</span>
            </span>
          )}
          <span className="px-4 py-2 bg-[var(--gold)] text-black rounded-full text-sm">
            {dish.category}
          </span>
        </motion.div>
      </motion.div>

      {/* Content */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="relative -mt-16 z-10"
      >
        <div className="glass-strong rounded-t-3xl p-6 space-y-6">
          {/* Title and Price */}
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h1 className="text-3xl gold-gradient mb-2 leading-tight">{dish.name}</h1>
              <div className="flex items-center space-x-2 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="text-[var(--gold)] fill-current" size={16} />
                ))}
                <span className="text-white/60 text-sm ml-2">4.9 (127 reviews)</span>
              </div>
              <div className="flex items-center space-x-4 text-sm text-white/70">
                <div className="flex items-center space-x-1">
                  <Clock size={14} />
                  <span>{dish.preparationTime}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users size={14} />
                  <span>{dish.servingSize}</span>
                </div>
              </div>
            </div>
            <span className="text-4xl text-[var(--gold)]">${dish.price}</span>
          </div>

          {/* Animated divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="h-0.5 bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent"
          />

          {/* AI Description */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="space-y-3"
          >
            <div className="flex items-center space-x-2">
              <Info className="text-[var(--gold)]" size={18} />
              <span className="text-[var(--gold)] text-sm">AI Enhanced Description</span>
            </div>
            <p className="text-white/80 leading-relaxed text-lg">
              {dish.description}. This exquisite dish combines traditional techniques with modern presentation, 
              carefully crafted to deliver an unforgettable culinary experience that balances flavor, texture, and visual appeal.
            </p>
          </motion.div>

          {/* Ingredients */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.0 }}
            className="space-y-3"
          >
            <div className="flex items-center space-x-2">
              <ChefHat className="text-[var(--gold)]" size={18} />
              <span className="text-[var(--gold)] text-sm">Premium Ingredients</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {dish.ingredients.map((ingredient, index) => (
                <motion.div
                  key={index}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 1.1 + index * 0.05 }}
                  className="glass p-2 rounded-lg text-sm text-white/80"
                >
                  • {ingredient}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Allergens */}
          {dish.allergens.length > 0 && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="space-y-3"
            >
              <div className="flex items-center space-x-2">
                <AlertTriangle className="text-orange-500" size={18} />
                <span className="text-orange-500 text-sm">Allergen Information</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {dish.allergens.map((allergen, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-orange-500/20 text-orange-400 rounded-full text-sm border border-orange-500/30"
                  >
                    {allergen}
                  </span>
                ))}
              </div>
            </motion.div>
          )}

          {/* Wine Pairing */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.3 }}
            className="space-y-3"
          >
            <div className="flex items-center space-x-2">
              <Wine className="text-[var(--gold)]" size={18} />
              <span className="text-[var(--gold)] text-sm">Sommelier Recommendations</span>
            </div>
            <div className="space-y-2">
              {winePairings.map((wine, index) => (
                <motion.div
                  key={index}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 1.4 + index * 0.1 }}
                  className="glass p-3 rounded-lg"
                >
                  <span className="text-white/80">{wine}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Nutrition Info */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.6 }}
            className="grid grid-cols-4 gap-4"
          >
            {Object.entries(nutritionInfo).map(([key, value], index) => (
              <motion.div
                key={key}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.7 + index * 0.1, type: "spring" }}
                className="glass text-center p-3 rounded-lg"
              >
                <p className="text-[var(--gold)] text-sm capitalize">{key}</p>
                <p className="text-white">{value}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Quantity and Add to Cart */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.8 }}
            className="flex items-center justify-between pt-6"
          >
            <div className="flex items-center space-x-4">
              <span className="text-white">Quantity:</span>
              <div className="flex items-center space-x-3">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 glass rounded-full flex items-center justify-center text-[var(--gold)]"
                >
                  <Minus size={16} />
                </motion.button>
                <span className="text-xl text-white w-8 text-center">{quantity}</span>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 glass rounded-full flex items-center justify-center text-[var(--gold)]"
                >
                  <Plus size={16} />
                </motion.button>
              </div>
            </div>

            <GlassButton onClick={handleAddToCart} size="lg">
              <Plus size={16} className="mr-2" />
              Add to Order
            </GlassButton>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}