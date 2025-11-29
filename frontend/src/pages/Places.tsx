import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useQuery } from '@tanstack/react-query';
import { PlaceApi } from '../lib/api';
import { placeCategories, districts } from '../data/content';
import { PlaceCard } from '../components/cards/PlaceCard';

const PlacesPage = () => {
  const [category, setCategory] = useState('Tất cả');
  const [district, setDistrict] = useState('');
  const [search, setSearch] = useState('');

  const { data: places = [], isLoading } = useQuery({
    queryKey: ['places', category, district, search],
    queryFn: () =>
      PlaceApi.list({
        category: category !== 'Tất cả' ? category : undefined,
        district: district || undefined,
        search: search || undefined,
      }),
  });

  return (
    <>
      <Helmet>
        <title>Danh mục địa điểm Đồng Tháp</title>
        <meta
          name="description"
          content="Tràm Chim, Làng hoa Sa Đéc, Xẻo Quýt, Đồng Sen Tháp Mười và nhiều địa điểm sinh thái, lịch sử khác."
        />
      </Helmet>

      <section className="bg-white/70">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h1 className="font-display text-4xl text-night">Danh mục địa điểm du lịch</h1>
          <p className="mt-4 text-night/70">
            Từng địa điểm kèm mô tả, bản đồ, giờ mở cửa và giá vé giúp bạn dễ dàng lập lịch trình.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <input
              type="text"
              placeholder="Tìm kiếm địa điểm, ví dụ Tràm Chim"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="rounded-2xl border border-white/80 bg-white/90 px-4 py-3 text-sm"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-2xl border border-white/80 bg-white/90 px-4 py-3 text-sm"
            >
              {placeCategories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            <select
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="rounded-2xl border border-white/80 bg-white/90 px-4 py-3 text-sm"
            >
              <option value="">Tất cả huyện/thành phố</option>
              {districts.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          {isLoading ? (
            <p className="mt-8 text-night/70">Đang tải dữ liệu...</p>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {places.map((place) => (
                <PlaceCard key={place.slug} place={place} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default PlacesPage;
