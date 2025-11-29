import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import dayjs from 'dayjs';
import type { Blog } from '../../types';

interface Props {
  blog: Blog;
  onSave?: (blog: Blog) => void;
}

export const BlogCard = ({ blog, onSave }: Props) => (
  <motion.article
    whileHover={{ translateY: -4 }}
    className="flex flex-col gap-4 rounded-3xl border border-black bg-white p-6"
  >
    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide text-black">
      {blog.tags?.map((tag) => (
        <span key={tag} className="rounded-full border border-black bg-white px-3 py-1 text-black">
          {tag}
        </span>
      ))}
    </div>

    <div>
      <h3 className="font-display text-2xl text-black">{blog.title}</h3>
      <p className="mt-3 text-sm text-black">{blog.excerpt}</p>
    </div>

    <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-widest text-black/60">
      <span>{dayjs(blog.publishedAt).format('DD/MM/YYYY')}</span>
      {blog.readingTime && <span>{blog.readingTime} phút đọc</span>}
    </div>

    <div className="mt-auto flex items-center gap-3">
      <Link
        to={`/blog/${blog.slug}`}
        className="rounded-full border border-black bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-black hover:text-white transition-colors"
      >
        Đọc bài viết
      </Link>
      {onSave && (
        <button
          className="rounded-full border border-black bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-black hover:text-white"
          onClick={() => onSave(blog)}
        >
          Lưu yêu thích
        </button>
      )}
    </div>
  </motion.article>
);
