import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Clock } from 'lucide-react';
import type { Place } from '../../types';

interface Props {
  place: Place;
}

export const PlaceCard = ({ place }: Props) => (
  <motion.div
    whileHover={{ translateY: -6 }}
    className="soft-card flex flex-col overflow-hidden rounded-3xl"
  >
    <div className="relative h-52 w-full overflow-hidden">
      <img
        src={place.heroImage}
        alt={place.name}
        className="h-full w-full object-cover"
        loading="lazy"
      />
      <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-night">
        {place.category}
      </span>
    </div>

    <div className="flex flex-1 flex-col gap-4 p-6">
      <div>
        <h3 className="font-display text-xl text-night">{place.name}</h3>
        <p className="mt-2 text-sm text-night/70">{place.summary}</p>
      </div>

      <div className="mt-auto space-y-3 text-sm text-night/70">
        {place.district && (
          <p className="flex items-center gap-2">
            <MapPin size={16} className="text-bamboo-500" />
            {place.district}
          </p>
        )}
        {place.openHours && (
          <p className="flex items-center gap-2">
            <Clock size={16} className="text-lotus-500" />
            {place.openHours}
          </p>
        )}
      </div>

      <Link
        to={`/dia-diem/${place.slug}`}
        className="mt-4 inline-flex items-center justify-center rounded-full border border-black bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-black hover:text-white transition-colors"
      >
        Xem chi tiết
      </Link>
    </div>
  </motion.div>
);
