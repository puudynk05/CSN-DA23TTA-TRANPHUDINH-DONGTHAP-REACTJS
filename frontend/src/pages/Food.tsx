import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { FoodApi } from '../lib/api';
import { FoodCard } from '../components/cards/FoodCard';
import type { Food } from '../types';

const FoodPage = () => {
  const [foods, setFoods] = useState<Food[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [region, setRegion] = useState('');

  useEffect(() => {
    loadFoods();
  }, [search, category, region]);

  const loadFoods = async () => {
    try {
      setLoading(true);
      const params: Record<string, string> = {};
      if (search) params.search = search;
      if (category) params.category = category;
      if (region) params.region = region;
      const data = await FoodApi.list(params);
      setFoods(data);
    } catch (err) {
      console.error('Failed to load foods:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Ẩm thực Đồng Tháp</title>
      </Helmet>

      <section className="bg-white/70">
        <div className="mx-auto max-w-5xl px-4 py-16">
          <p className="text-sm uppercase tracking-[0.5em] text-bamboo-500">Ẩm thực</p>
          <h1 className="mt-4 font-display text-4xl text-night">Bản đồ món ngon Đồng Tháp</h1>
          <p className="mt-4 text-night/70">
            Hủ tiếu Sa Đéc, vịt tiềm hạt sen, bún cá rô đồng, bánh phồng tôm Sa Giang... mỗi món đều mang sắc hồng sen.
          </p>

          {/* Filters */}
          <div className="mt-8 flex flex-wrap gap-4">
            <input
              type="text"
              placeholder="Tìm kiếm món ăn..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 min-w-[200px] rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
            >
              <option value="">Tất cả danh mục</option>
              <option value="món chính">Món chính</option>
              <option value="món phụ">Món phụ</option>
              <option value="đồ uống">Đồ uống</option>
              <option value="bánh kẹo">Bánh kẹo</option>
            </select>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
            >
              <option value="">Tất cả vùng</option>
              <option value="Bắc">Bắc</option>
              <option value="Trung">Trung</option>
              <option value="Nam">Nam</option>
            </select>
          </div>

          {/* Food List */}
          {loading ? (
            <div className="mt-10 text-center py-12">Đang tải...</div>
          ) : foods.length === 0 ? (
            <div className="mt-10 text-center py-12 text-night/70">Không tìm thấy món ăn nào</div>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {foods.map((food) => (
                <FoodCard key={food._id || food.name} food={food} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default FoodPage;
