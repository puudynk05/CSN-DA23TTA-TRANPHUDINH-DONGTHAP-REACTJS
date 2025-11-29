import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useQuery } from '@tanstack/react-query';
import { BlogApi, FavoriteApi } from '../lib/api';
import { blogTags } from '../data/content';
import { BlogCard } from '../components/cards/BlogCard';
import { useAuth } from '../hooks/useAuth';

const BlogsPage = () => {
  const [tag, setTag] = useState('');
  const [search, setSearch] = useState('');
  const { user } = useAuth();

  const { data: blogs = [], isLoading } = useQuery({
    queryKey: ['blogs', tag, search],
    queryFn: () =>
      BlogApi.list({
        status: 'published',
        tag: tag || undefined,
        search: search || undefined,
      }),
  });

  const handleSave = async (blogId?: string) => {
    if (!blogId) return;
    if (!user) {
      alert('Đăng nhập để lưu bài viết yêu thích nhé!');
      return;
    }
    await FavoriteApi.add(blogId);
  };

  return (
    <>
      <Helmet>
        <title>Blog du lịch Đồng Tháp</title>
      </Helmet>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-black">Blog</p>
            <h1 className="font-display text-4xl text-black">Câu chuyện sen hồng</h1>
          </div>
          <input
            className="rounded-full border border-black bg-white px-4 py-3 text-sm text-black placeholder:text-black/50"
            placeholder="Tìm kiếm bài viết"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            onClick={() => setTag('')}
            className={`rounded-full border border-black px-4 py-2 text-sm ${
              tag === '' ? 'bg-black text-white' : 'bg-white text-black'
            }`}
          >
            Tất cả chủ đề
          </button>
          {blogTags.map((item) => (
            <button
              key={item}
              onClick={() => setTag(item)}
              className={`rounded-full border border-black px-4 py-2 text-sm ${
                tag === item ? 'bg-black text-white' : 'bg-white text-black'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {isLoading ? (
          <p className="mt-10 text-black">Đang tải bài viết...</p>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {blogs.map((blog) => (
              <BlogCard
                key={blog.slug}
                blog={blog}
                onSave={user ? () => handleSave(blog._id) : undefined}
              />
            ))}
          </div>
        )}
      </section>
    </>
  );
};

export default BlogsPage;
