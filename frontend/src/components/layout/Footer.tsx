import { Link } from 'react-router-dom';
import { Facebook, Instagram, Youtube, Leaf } from 'lucide-react';

const socials = [
  { icon: Facebook, label: 'Facebook', href: 'https://www.facebook.com/dongthaptravel' },
  { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/visitdongthap' },
  { icon: Youtube, label: 'YouTube', href: 'https://www.youtube.com/dongthap' },
];

export const Footer = () => (
  <footer className="mt-16 border-t border-white/60 bg-white/70">
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-4">
      <div>
        <div className="flex items-center gap-2">
          <Leaf className="text-bamboo-500" />
          <div>
            <p className="font-display text-lg font-semibold text-night">
              Đồng Tháp Studio
            </p>
            <p className="text-xs tracking-[0.3em] text-lotus-500">
              Thuần khiết như hồn sen
            </p>
          </div>
        </div>
        <p className="mt-4 text-sm text-night/70">
          Cổng thông tin du lịch hiện đại giới thiệu lịch sử, văn hoá và trải nghiệm sen hồng đến bạn bè gần xa.
        </p>
      </div>

      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-night/70">
          Điều hướng
        </p>
        <ul className="mt-4 space-y-2 text-sm text-night/80">
          <li>
            <Link to="/" className="hover:text-bamboo-600">
              Trang chủ
            </Link>
          </li>
          <li>
            <Link to="/gioi-thieu" className="hover:text-bamboo-600">
              Giới thiệu
            </Link>
          </li>
          <li>
            <Link to="/dia-diem" className="hover:text-bamboo-600">
              Địa điểm
            </Link>
          </li>
          <li>
            <Link to="/blog" className="hover:text-bamboo-600">
              Tin tức & Blog
            </Link>
          </li>
          <li>
            <Link to="/am-thuc" className="hover:text-bamboo-600">
              Ẩm thực
            </Link>
          </li>
        </ul>
      </div>

      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-night/70">
          Liên hệ
        </p>
        <ul className="mt-4 space-y-2 text-sm text-night/80">
          <li>Trung tâm Xúc tiến Du lịch Đồng Tháp</li>
          <li>112 Nguyễn Huệ, TP. Cao Lãnh</li>
          <li>Hotline: 1900 5555 27</li>
          <li>Email: hello@dongthap.vn</li>
        </ul>
      </div>

      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-night/70">
          Kết nối
        </p>
        <div className="mt-4 flex gap-3">
          {socials.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/70 text-night hover:border-bamboo-400 hover:text-bamboo-500"
            >
              <item.icon size={18} />
            </a>
          ))}
        </div>
        <p className="mt-6 text-xs text-night/60">
          © {new Date().getFullYear()} Đồng Tháp Studio. Made with be sen.
        </p>
      </div>
    </div>
  </footer>
);
