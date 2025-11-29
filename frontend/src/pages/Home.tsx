import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { Helmet } from 'react-helmet-async';
import { PlaceApi, BlogApi } from '../lib/api';
import { heroHighlights, stats, foodHighlights, coreValues } from '../data/content';
import { PlaceCard } from '../components/cards/PlaceCard';
import { BlogCard } from '../components/cards/BlogCard';
import { FoodCard } from '../components/cards/FoodCard';

const fadeIn = {
  hidden: { opacity: 0, translateY: 20 },
  visible: { opacity: 1, translateY: 0 },
};

const HomePage = () => {
  const { data: places = [] } = useQuery({
    queryKey: ['places', 'home'],
    queryFn: () => PlaceApi.list(),
  });

  const { data: blogs = [] } = useQuery({
    queryKey: ['blogs', 'home'],
    queryFn: () => BlogApi.list({ status: 'published' }),
  });

  return (
    <>
      <Helmet>
        <title>Đồng Tháp - Thuần khiết như hồn sen</title>
        <meta
          name="description"
          content="Khám phá du lịch Đồng Tháp: Tràm Chim, Sa Đéc, ẩm thực sen hồng và những trải nghiệm bản địa chuẩn SEO."
        />
      </Helmet>

      <section className="hero-noise relative overflow-hidden bg-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-2">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.5em] text-bamboo-500">
              Đồng Tháp 2025
            </p>
            <h1 className="font-display text-4xl leading-tight text-night md:text-5xl">
              Thuần khiết như hồn sen, hiện đại như nhịp sống mới.
            </h1>
            <p className="text-lg text-night/70">
              Website giới thiệu lịch sử, văn hoá, địa điểm và ẩm thực tỉnh Đồng Tháp với thiết kế chuẩn SEO, tối ưu trên mọi thiết bị.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/dia-diem"
                className="rounded-full bg-night px-6 py-3 text-sm font-semibold text-white shadow-soft"
              >
                Khám phá địa điểm
              </Link>
              <Link
                to="/gioi-thieu"
                className="rounded-full border border-night/10 px-6 py-3 text-sm font-semibold text-night/70"
              >
                Tìm hiểu lịch sử
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="rounded-[32px] border border-white/60 bg-white/80 p-6 shadow-soft"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-lotus-500">
              Dấu ấn sen hồng
            </p>
            <div className="mt-4 grid gap-4">
              {heroHighlights.map((item) => (
                <div key={item.title} className="rounded-2xl border border-white/70 p-4">
                  <p className="text-xs font-semibold uppercase tracking-widest text-bamboo-500">
                    {item.badge}
                  </p>
                  <h3 className="mt-2 font-display text-xl text-night">{item.title}</h3>
                  <p className="text-sm text-night/70">{item.description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-white/70 bg-white/60">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-3xl text-bamboo-600">{stat.value}</p>
              <p className="mt-2 text-sm text-night/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.5em] text-bamboo-500">Địa điểm</p>
            <h2 className="mt-2 font-display text-3xl text-night">Bản đồ cảm hứng Đồng Tháp</h2>
          </div>
          <Link to="/dia-diem" className="text-sm font-semibold text-lotus-500">
            Xem tất cả địa điểm →
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {(places || []).slice(0, 3).map((place) => (
            <PlaceCard key={place.slug} place={place} />
          ))}
        </div>
      </section>

      <section className="bg-white text-night">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.5em] text-bamboo-500">
              Giá trị cốt lõi
            </p>
            <h2 className="mt-4 font-display text-3xl text-night">
              Lịch sử - văn hoá - con người Đồng Tháp
            </h2>
            <p className="mt-4 text-sm text-night/70">
              Câu chuyện từ khẩn hoang Đồng Tháp Mười đến thành phố sinh thái sáng tạo. Tỉnh đặt mục tiêu phát triển du lịch xanh, kinh tế sen và làng nghề thông minh.
            </p>
          </div>
          <div className="space-y-4">
            {coreValues.map((value) => (
              <div
                key={value.title}
                className="rounded-3xl border border-night/10 bg-bamboo-50/50 p-5"
              >
                <h3 className="font-display text-xl text-night">{value.title}</h3>
                <p className="text-sm text-night/70">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.5em] text-bamboo-500">Blog</p>
            <h2 className="mt-2 font-display text-3xl text-night">
              Tin tức & câu chuyện sen hồng
            </h2>
          </div>
          <Link to="/blog" className="text-sm font-semibold text-lotus-500">
            Xem blog →
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {(blogs || []).slice(0, 2).map((blog) => (
            <BlogCard key={blog.slug} blog={blog} />
          ))}
        </div>
      </section>

      <section className="bg-bamboo-50/50">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.5em] text-bamboo-500">
                Ẩm thực Đồng Tháp
              </p>
              <h2 className="mt-2 font-display text-3xl text-night">
                Thực đơn sen hồng nổi bật
              </h2>
            </div>
            <Link to="/am-thuc" className="text-sm font-semibold text-bamboo-600">
              Xem thêm món ngon →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {foodHighlights.map((food) => (
              <FoodCard key={food.name} food={food} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-[32px] bg-white px-8 py-10 text-center text-night">
          <p className="text-xs uppercase tracking-[0.5em] text-night/70">
            Tham gia cộng đồng sen hồng
          </p>
          <h2 className="mt-4 font-display text-3xl text-night">
            Bạn sẵn sàng lên kế hoạch vi vu Đồng Tháp?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-night/70">
            Đăng ký tài khoản để lưu lại địa điểm yêu thích, viết bình luận và nhận bản tin lễ hội mới nhất từ Trung tâm Xúc tiến Du lịch Đồng Tháp.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              to="/dang-ky"
              className="rounded-full border-2 border-night bg-white px-6 py-3 text-sm font-semibold text-night"
            >
              Tạo tài khoản
            </Link>
            <Link
              to="/dang-nhap"
              className="rounded-full border border-night/20 px-6 py-3 text-sm font-semibold text-night"
            >
              Đăng nhập
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;
