import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Dish } from '../data/dishes';
import { Star, Clock } from 'lucide-react';

interface DishCardProps {
  dish: Dish;
  onClick: () => void;
  index: number;
}

export function DishCard({ dish, onClick, index }: DishCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ 
        y: -10, 
        rotateX: 5,
        rotateY: 2,
        scale: 1.02
      }}
      whileTap={{ scale: 0.98 }}
      className="glass rounded-2xl overflow-hidden glow-gold group cursor-pointer"
      onClick={onClick}
      style={{
        transformStyle: 'preserve-3d',
        perspective: '1000px'
      }}
    >
      <div className="relative h-48 overflow-hidden">
        <ImageWithFallback
          src={dish.image}
          alt={dish.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute top-3 right-3 flex space-x-2">
          {dish.isChefSpecial && (
            <span className="px-2 py-1 text-xs bg-red-600 text-white rounded-full flex items-center space-x-1">
              <Star size={10} fill="currentColor" />
              <span>Chef's Special</span>
            </span>
          )}
          <span className="px-3 py-1 text-xs bg-[var(--gold)] text-black rounded-full">
            {dish.category}
          </span>
        </div>
      </div>
      
      <div className="p-4 space-y-3">
        <div className="flex justify-between items-start">
          <h3 className="gold-gradient text-lg leading-tight">{dish.name}</h3>
          <span className="text-[var(--gold)] text-lg">${dish.price}</span>
        </div>
        
        <p className="text-white/80 text-sm leading-relaxed line-clamp-2 mb-2">
          {dish.description}
        </p>
        
        <div className="flex items-center justify-between text-xs text-white/60">
          <div className="flex items-center space-x-1">
            <Clock size={12} />
            <span>{dish.preparationTime}</span>
          </div>
          <span>{dish.servingSize}</span>
        </div>
        
        <motion.div
          className="w-full h-0.5 bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent opacity-0 group-hover:opacity-100"
          initial={{ scaleX: 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </motion.div>
  );
}