import { motion } from 'motion/react';
import { DishCard } from './DishCard';
import { GlassButton } from './GlassButton';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Sparkles, ChefHat, Star } from 'lucide-react';
import { dishes, getFeaturedDishes, getAllCategories, Dish } from '../data/dishes';
import { useState } from 'react';

interface HomeScreenProps {
  onDishSelect: (dish: Dish) => void;
}

export function HomeScreen({ onDishSelect }: HomeScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  const featuredDishes = getFeaturedDishes();
  const categories = getAllCategories();
  const mainFeaturedDish = featuredDishes[0]; // Wagyu as main hero
  
  const filteredDishes = selectedCategory 
    ? dishes.filter(dish => dish.category === selectedCategory)
    : dishes;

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
        className="pt-12 pb-6 text-center"
      >
        <h1 className="text-2xl gold-gradient mb-2">LuxeDine AI</h1>
        <p className="text-white/60">Curated dining experience</p>
      </motion.div>

      {/* AI Recommendation Hero */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="mb-8 mx-4"
      >
        <div className="glass-strong rounded-3xl overflow-hidden glow-gold-strong">
          <div className="relative">
            <ImageWithFallback
              src={mainFeaturedDish.image}
              alt={mainFeaturedDish.name}
              className="w-full h-64 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            
            <div className="absolute top-4 left-4 flex items-center space-x-2">
              <Sparkles className="text-[var(--gold)]" size={20} />
              <span className="text-[var(--gold)] text-sm tracking-wide">Tonight's AI Recommendation</span>
            </div>
            
            <div className="absolute bottom-6 left-6 right-6">
              <h2 className="text-2xl gold-gradient mb-2">{mainFeaturedDish.name}</h2>
              <p className="text-white/80 text-sm mb-4 leading-relaxed">{mainFeaturedDish.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-3xl text-[var(--gold)]">${mainFeaturedDish.price}</span>
                <GlassButton onClick={() => onDishSelect(mainFeaturedDish)}>
                  <ChefHat size={16} className="mr-2" />
                  View Details
                </GlassButton>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Featured Dishes Section */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between px-4 mb-6">
          <div className="flex items-center space-x-2">
            <Star className="text-[var(--gold)]" size={20} />
            <h2 className="text-xl text-white">Featured Dishes</h2>
          </div>
          <span className="text-[var(--gold)] text-sm">Swipe to explore</span>
        </div>

        <div className="flex space-x-4 px-4 overflow-x-auto scrollbar-hide">
          {featuredDishes.slice(1, 4).map((dish, index) => (
            <motion.div
              key={dish.id}
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.7 + index * 0.1, duration: 0.6 }}
              whileHover={{ y: -5, scale: 1.02 }}
              onClick={() => onDishSelect(dish)}
              className="flex-shrink-0 w-64 glass rounded-xl overflow-hidden glow-gold cursor-pointer"
            >
              <div className="relative h-32">
                <ImageWithFallback
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-2 right-2">
                  <span className="px-2 py-1 text-xs bg-[var(--gold)] text-black rounded-full">
                    Featured
                  </span>
                </div>
              </div>
              <div className="p-3">
                <h3 className="gold-gradient text-sm mb-1">{dish.name}</h3>
                <p className="text-white/60 text-xs line-clamp-2 mb-2">{dish.description}</p>
                <span className="text-[var(--gold)] text-lg">${dish.price}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Category Filter */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="mb-6 px-4"
      >
        <div className="flex space-x-3 overflow-x-auto scrollbar-hide">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedCategory(null)}
            className={`flex-shrink-0 px-4 py-2 rounded-full transition-all duration-300 ${
              selectedCategory === null
                ? 'bg-[var(--gold)] text-black'
                : 'glass text-[var(--gold)] border-[var(--gold)]/30'
            }`}
          >
            All
          </motion.button>
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
              className={`flex-shrink-0 px-4 py-2 rounded-full transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-[var(--gold)] text-black'
                  : 'glass text-[var(--gold)] border-[var(--gold)]/30'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Menu Grid */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.8 }}
        className="space-y-6"
      >
        <div className="flex items-center justify-between px-4">
          <h2 className="text-xl text-white">
            {selectedCategory ? `${selectedCategory} Menu` : 'Complete Menu'}
          </h2>
          <span className="text-[var(--gold)] text-sm">
            {filteredDishes.length} dishes
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 px-4">
          {filteredDishes.map((dish, index) => (
            <DishCard
              key={dish.id}
              dish={dish}
              onClick={() => onDishSelect(dish)}
              index={index}
            />
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}