import { useQuery } from '@tanstack/react-query';
import { Helmet } from 'react-helmet-async';
import { FavoriteApi } from '../lib/api';
import { useAuth } from '../hooks/useAuth';
import { BlogCard } from '../components/cards/BlogCard';

const ProfilePage = () => {
  const { user, logout } = useAuth();
  const { data: favorites = [], refetch } = useQuery({
    queryKey: ['favorites'],
    queryFn: () => FavoriteApi.list(),
    enabled: Boolean(user),
  });

  return (
    <>
      <Helmet>
        <title>Hồ sơ của bạn | Đồng Tháp</title>
      </Helmet>

      <section className="mx-auto max-w-5xl px-4 py-16">
        <div className="rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-soft">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-bamboo-500">Hồ sơ</p>
              <h1 className="mt-2 font-display text-3xl text-night">
                Xin chào, {user?.name}
              </h1>
              <p className="text-sm text-night/70">{user?.email}</p>
            </div>
            <button
              onClick={logout}
              className="rounded-full border border-night/10 px-4 py-2 text-sm font-semibold text-night/80"
            >
              Đăng xuất
            </button>
          </div>

          <div className="mt-8">
            <h2 className="font-display text-2xl text-night">Bài viết yêu thích</h2>
            {favorites.length ? (
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {favorites.map((blog) => (
                  <BlogCard
                    key={blog.slug}
                    blog={blog}
                    onSave={async () => {
                      await FavoriteApi.remove(blog._id || '');
                      refetch();
                    }}
                  />
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-night/70">
                Bạn chưa lưu bài viết nào. Khám phá blog và nhấn "Lưu yêu thích" để tạo bộ sưu tập riêng.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default ProfilePage;
