import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Helmet } from 'react-helmet-async';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { BlogApi, CommentApi, FavoriteApi } from '../lib/api';
import { useAuth } from '../hooks/useAuth';

const BlogDetailPage = () => {
  const { slug } = useParams();
  const { user } = useAuth();
  const [comment, setComment] = useState('');
  const [saving, setSaving] = useState(false);

  const { data: blog, isLoading } = useQuery({
    queryKey: ['blog', slug],
    queryFn: () => BlogApi.detail(slug || ''),
    enabled: Boolean(slug),
  });

  const { data: comments = [], refetch } = useQuery({
    queryKey: ['comments', blog?._id],
    queryFn: () => CommentApi.list(blog?._id || ''),
    enabled: Boolean(blog?._id),
  });

  const handleSave = async () => {
    if (!blog?._id) return;
    if (!user) {
      alert('Đăng nhập để lưu bài viết yêu thích nhé!');
      return;
    }
    setSaving(true);
    await FavoriteApi.add(blog._id);
    setSaving(false);
  };

  const handleComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!blog?._id || !comment.trim()) return;
    await CommentApi.create(blog._id, comment.trim());
    setComment('');
    refetch();
  };

  if (isLoading || !blog) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-night/70">
        Đang tải bài viết...
      </div>
    );
  }

  // Layout Mobile: Tất cả xếp dọc
  const MobileLayout = () => (
    <article className="mx-auto max-w-4xl px-4 py-8 lg:hidden">
      <p className="text-xs uppercase tracking-[0.5em] text-bamboo-500">Blog</p>
      <h1 className="mt-4 font-display text-3xl text-night">{blog.title}</h1>
      <p className="mt-4 text-sm text-night/70">{blog.excerpt}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          onClick={handleSave}
          className="rounded-full border-2 border-black bg-white px-5 py-2 text-sm font-semibold text-black"
        >
          {saving ? 'Đang lưu...' : 'Lưu bài viết'}
        </button>
      </div>

      {blog.heroImage && (
        <div className="mt-8 overflow-hidden rounded-3xl border border-black">
          <img src={blog.heroImage} alt={blog.title} className="w-full" />
        </div>
      )}

      <div className="prose prose-sm mt-8 max-w-none text-night/80 prose-headings:text-night">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{blog.content}</ReactMarkdown>
      </div>

      <section className="mt-12 rounded-3xl border-2 border-black bg-white p-6">
        <h2 className="font-display text-xl text-night">Bình luận</h2>
        {user ? (
          <form onSubmit={handleComment} className="mt-6 space-y-3">
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Chia sẻ cảm nhận của bạn về vùng đất sen hồng"
              className="w-full rounded-2xl border-2 border-black bg-white px-4 py-3 text-sm text-black placeholder:text-black/50"
              rows={3}
            />
            <button
              type="submit"
              className="w-full rounded-full border-2 border-black bg-black px-6 py-3 text-sm font-semibold text-white"
            >
              Gửi bình luận
            </button>
          </form>
        ) : (
          <p className="mt-4 text-sm text-night/70">
            Đăng nhập để bình luận và lưu bài viết yêu thích.
          </p>
        )}

        <div className="mt-8 space-y-4">
          {comments.map((item) => (
            <div
              key={item._id}
              className="rounded-3xl border-2 border-black bg-white p-4 text-sm"
            >
              <p className="font-semibold text-night">
                {item.user?.name || 'Du khách'}
              </p>
              <p className="mt-2 text-night/70">{item.content}</p>
            </div>
          ))}
          {!comments.length && <p className="text-sm text-night/60">Chưa có bình luận nào.</p>}
        </div>
      </section>
    </article>
  );

  // Layout Desktop: Nội dung chính bên trái, sidebar bên phải
  const DesktopLayout = () => (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main Content - Left Side */}
        <article className="lg:col-span-2">
          <p className="text-xs uppercase tracking-[0.5em] text-bamboo-500">Blog</p>
          <h1 className="mt-4 font-display text-4xl text-night">{blog.title}</h1>
          <p className="mt-4 text-lg text-night/70">{blog.excerpt}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={handleSave}
              className="rounded-full border-2 border-black bg-white px-5 py-2 text-sm font-semibold text-black hover:bg-black hover:text-white transition-colors"
            >
              {saving ? 'Đang lưu...' : 'Lưu bài viết'}
            </button>
          </div>

          {blog.heroImage && (
            <div className="mt-10 overflow-hidden rounded-3xl border-2 border-black">
              <img src={blog.heroImage} alt={blog.title} className="w-full" />
            </div>
          )}

          <div className="prose prose-lg mt-10 max-w-none text-night/80 prose-headings:text-night">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{blog.content}</ReactMarkdown>
          </div>

          <section className="mt-16 rounded-3xl border-2 border-black bg-white p-8">
            <h2 className="font-display text-2xl text-night">Bình luận</h2>
            {user ? (
              <form onSubmit={handleComment} className="mt-6 space-y-4">
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Chia sẻ cảm nhận của bạn về vùng đất sen hồng"
                  className="w-full rounded-2xl border-2 border-black bg-white px-4 py-3 text-sm text-black placeholder:text-black/50 focus:outline-none focus:ring-2 focus:ring-black"
                  rows={4}
                />
                <button
                  type="submit"
                  className="rounded-full border-2 border-black bg-black px-6 py-3 text-sm font-semibold text-white hover:bg-white hover:text-black transition-colors"
                >
                  Gửi bình luận
                </button>
              </form>
            ) : (
              <p className="mt-4 text-sm text-night/70">
                Đăng nhập để bình luận và lưu bài viết yêu thích.
              </p>
            )}

            <div className="mt-8 space-y-4">
              {comments.map((item) => (
                <div
                  key={item._id}
                  className="rounded-3xl border-2 border-black bg-white p-5 text-sm"
                >
                  <p className="font-semibold text-night">
                    {item.user?.name || 'Du khách'}
                  </p>
                  <p className="mt-2 text-night/70">{item.content}</p>
                </div>
              ))}
              {!comments.length && <p className="text-sm text-night/60">Chưa có bình luận nào.</p>}
            </div>
          </section>
        </article>

        {/* Sidebar - Right Side */}
        <aside className="lg:col-span-1">
          <div className="sticky top-24 space-y-6">
            {/* Author Info */}
            {blog.author && (
              <div className="rounded-3xl border-2 border-black bg-white p-6">
                <p className="text-xs uppercase tracking-[0.4em] text-black">Tác giả</p>
                <h3 className="mt-2 font-display text-xl text-black">
                  {blog.author.name || 'Đồng Tháp Studio'}
                </h3>
                {blog.author.role && (
                  <p className="mt-2 text-sm text-black/70 capitalize">{blog.author.role}</p>
                )}
              </div>
            )}

            {/* Blog Meta */}
            <div className="rounded-3xl border-2 border-black bg-white p-6">
              <p className="text-xs uppercase tracking-[0.4em] text-black">Thông tin</p>
              <div className="mt-4 space-y-3 text-sm text-black">
                {blog.readingTime && (
                  <div className="flex items-center justify-between">
                    <span className="text-black/70">Thời gian đọc</span>
                    <span className="font-semibold">{blog.readingTime} phút</span>
                  </div>
                )}
                {blog.publishedAt && (
                  <div className="flex items-center justify-between">
                    <span className="text-black/70">Ngày đăng</span>
                    <span className="font-semibold">
                      {new Date(blog.publishedAt).toLocaleDateString('vi-VN')}
                    </span>
                  </div>
                )}
                {blog.tags && blog.tags.length > 0 && (
                  <div className="mt-4">
                    <span className="text-black/70 text-xs">Tags</span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {blog.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-black bg-white px-3 py-1 text-xs text-black"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Comments Count */}
            <div className="rounded-3xl border-2 border-black bg-white p-6">
              <p className="text-xs uppercase tracking-[0.4em] text-black">Bình luận</p>
              <p className="mt-2 font-display text-2xl text-black">{comments.length}</p>
              <p className="text-sm text-black/70">bình luận</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );

  return (
    <>
      <Helmet>
        <title>{blog.seo?.title || blog.title}</title>
        <meta name="description" content={blog.seo?.description || blog.excerpt} />
      </Helmet>

      {/* Mobile Layout */}
      <MobileLayout />

      {/* Desktop Layout */}
      <div className="hidden lg:block">
        <DesktopLayout />
      </div>
    </>
  );
};

export default BlogDetailPage;
