import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import type { Food, FoodSpot } from '../../types';

interface Props {
  food: Food | FoodSpot;
}

export const FoodCard = ({ food }: Props) => {
  const image = 'image' in food ? food.image : food.heroImage || food.image || '';
  const description = 'description' in food ? food.description : food.summary || food.description || '';
  const location = 'location' in food ? food.location : '';
  const priceRange = 'priceRange' in food ? food.priceRange : '';
  const specialty = 'specialty' in food ? food.specialty : '';
  const slug = 'slug' in food ? food.slug : undefined;

  const cardContent = (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="flex flex-col gap-4 rounded-3xl bg-white/90 p-5 shadow-soft"
    >
      <div className="h-40 overflow-hidden rounded-2xl">
        <img
          src={image || 'https://via.placeholder.com/400x300?text=Food'}
          alt={food.name}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-lotus-400">
          Ẩm thực Đồng Tháp
        </p>
        <h3 className="mt-2 font-display text-xl text-night">{food.name}</h3>
        <p className="mt-2 text-sm text-night/70 line-clamp-2">{description}</p>
      </div>
      {(location || priceRange || specialty) && (
        <div className="rounded-2xl bg-bamboo-50/60 p-4 text-sm text-night/80">
          {location && <p className="font-semibold text-bamboo-700">{location}</p>}
          {priceRange && <p>{priceRange}</p>}
          {specialty && <p>{specialty}</p>}
        </div>
      )}
    </motion.div>
  );

  if (slug) {
    return <Link to={`/am-thuc/${slug}`}>{cardContent}</Link>;
  }

  return cardContent;
};
