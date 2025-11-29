import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Helmet } from 'react-helmet-async';
import { PlaceApi } from '../lib/api';
import type { Place } from '../types';

const getMapEmbedUrl = (place: Place): string | null => {
  // Check if mapEmbed exists and is a valid complete URL
  if (place.mapEmbed && place.mapEmbed.startsWith('https://www.google.com/maps/embed')) {
    // Check if URL is complete - must have proper ending markers
    // Complete URLs typically have !5e0 or !5m2 markers at the end
    // Also check length - incomplete URLs from seed data are usually < 100 chars
    const hasEndMarker = place.mapEmbed.includes('!5e0') || place.mapEmbed.includes('!5m2');
    const isLongEnough = place.mapEmbed.length > 150;
    
    if (hasEndMarker || isLongEnough) {
      return place.mapEmbed;
    }
    // If incomplete (like the ones in seed data), ignore it and use geo coordinates
  }
  
  // Fallback to geo coordinates if available
  if (place.geo) {
    // Generate a proper embed URL from coordinates
    // Using a standard format that Google Maps accepts
    const lat = place.geo.lat;
    const lng = place.geo.lng;
    // Use a simple, reliable embed format with coordinates
    // This format works without requiring API keys
    return `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3000!2d${lng}!3d${lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTBcJzE3JzI1LjgiTiAxMDVcJzQ0JzIzLjgiRQ!5e0!3m2!1sen!2sus!4v${Date.now()}!5m2!1sen!2sus`;
  }
  
  return null;
};

const PlaceDetailPage = () => {
  const { slug } = useParams();
  const { data: place, isLoading } = useQuery({
    queryKey: ['place', slug],
    queryFn: () => PlaceApi.detail(slug || ''),
    enabled: Boolean(slug),
  });

  if (isLoading || !place) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-night/70">
        Đang tải thông tin địa điểm...
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{place.name} | Du lịch Đồng Tháp</title>
        <meta name="description" content={place.summary} />
      </Helmet>

      <div className="relative h-[50vh] w-full">
        <img
          src={place.heroImage}
          alt={place.name}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night/70 to-transparent" />
        <div className="absolute bottom-8 left-1/2 w-full max-w-4xl -translate-x-1/2 px-4">
          <h1 className="font-display text-4xl text-white">{place.name}</h1>
          <p className="mt-4 max-w-3xl text-white/80">{place.summary}</p>
        </div>
      </div>

      <section className="mx-auto max-w-5xl px-4 py-14">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="rounded-3xl border border-white/70 bg-white/90 p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.4em] text-bamboo-500">
              Thông tin
            </p>
            <ul className="mt-4 space-y-3 text-sm text-night/70">
              <li>Danh mục: {place.category}</li>
              {place.district && <li>Địa phương: {place.district}</li>}
              {place.openHours && <li>Giờ mở cửa: {place.openHours}</li>}
              {place.ticketPrice && <li>Giá vé: {place.ticketPrice}</li>}
              {place.bestTime && <li>Thời điểm đẹp: {place.bestTime}</li>}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-sm uppercase tracking-[0.4em] text-bamboo-500">Câu chuyện</p>
            <p className="mt-4 text-night/80">{place.description}</p>
            {place.experiences && (
              <div className="mt-6">
                <p className="text-sm font-semibold uppercase tracking-[0.4em] text-bamboo-500">
                  Trải nghiệm nổi bật
                </p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-night/80">
                  {place.experiences.map((exp) => (
                    <li key={exp}>{exp}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {place.gallery && place.gallery.length > 0 && (
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {place.gallery.map((image) => (
              <img
                key={image}
                src={image}
                alt="Gallery"
                className="h-64 w-full rounded-3xl object-cover"
              />
            ))}
          </div>
        )}

        {(() => {
          const mapUrl = getMapEmbedUrl(place);
          return mapUrl ? (
            <div className="mt-10 overflow-hidden rounded-3xl border border-white/70">
              <iframe
                title="Google map"
                src={mapUrl}
                width="100%"
                height="360"
                loading="lazy"
                className="w-full"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          ) : null;
        })()}
      </section>
    </>
  );
};

export default PlaceDetailPage;
