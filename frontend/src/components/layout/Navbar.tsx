import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../hooks/useAuth';

const links = [
  { label: 'Trang chủ', to: '/' },
  { label: 'Giới thiệu', to: '/gioi-thieu' },
  { label: 'Địa điểm', to: '/dia-diem' },
  { label: 'Blog', to: '/blog' },
  { label: 'Ẩm thực', to: '/am-thuc' },
];

export const Navbar = () => {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const NavItems = (
    <nav className="flex flex-col gap-4 md:flex-row md:items-center">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) =>
            `text-sm font-medium transition-colors ${
              isActive
                ? 'text-night'
                : 'text-night/70 hover:text-night'
            }`
          }
          onClick={() => setOpen(false)}
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="flex flex-col">
          <span className="font-display text-xl font-semibold text-night">
            Đồng Tháp Studio
          </span>
          <span className="text-xs uppercase tracking-[0.3em] text-night/70">
            Thuần khiết như hồn sen
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {NavItems}
          <div className="flex items-center gap-3">
            {user ? (
              <>
                <Link
                  to="/ho-so"
                  className="rounded-full border border-night/20 px-4 py-2 text-sm font-semibold text-night hover:border-night/40"
                >
                  Xin chào, {user.name.split(' ')[0]}
                </Link>
                <button
                  onClick={logout}
                  className="rounded-full bg-lotus-500 px-4 py-2 text-sm font-semibold text-white shadow-soft hover:bg-lotus-600"
                >
                  Đăng xuất
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/dang-nhap"
                  className="text-sm font-medium text-night/80 hover:text-night"
                >
                  Đăng nhập
                </Link>
                <Link
                  to="/dang-ky"
                  className="rounded-full border-2 border-night bg-white px-4 py-2 text-sm font-semibold text-night shadow-soft"
                >
                  Tham gia
                </Link>
              </>
            )}
          </div>
        </div>

        <button
          className="rounded-full border border-white/70 p-2 text-night md:hidden"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden"
          >
            <div className="space-y-4 border-t border-white/60 bg-white/90 px-4 py-6">
              {NavItems}
              <div className="flex flex-col gap-3">
                {user ? (
                  <>
                    <Link
                      to="/ho-so"
                      className="rounded-full border border-night/20 px-4 py-2 text-center text-sm font-semibold text-night"
                      onClick={() => setOpen(false)}
                    >
                      Hồ sơ của bạn
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setOpen(false);
                      }}
                      className="rounded-full bg-lotus-500 px-4 py-2 text-sm font-semibold text-white"
                    >
                      Đăng xuất
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/dang-nhap"
                      className="rounded-full border border-night/20 px-4 py-2 text-center text-sm font-semibold text-night"
                      onClick={() => setOpen(false)}
                    >
                      Đăng nhập
                    </Link>
                    <Link
                      to="/dang-ky"
                      className="rounded-full border-2 border-night bg-white px-4 py-2 text-center text-sm font-semibold text-night"
                      onClick={() => setOpen(false)}
                    >
                      Đăng ký trải nghiệm
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
