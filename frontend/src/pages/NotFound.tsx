import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <section className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
    <p className="text-sm uppercase tracking-[0.5em] text-bamboo-500">404</p>
    <h1 className="mt-4 font-display text-4xl text-night">Trang bạn tìm không tồn tại</h1>
    <p className="mt-4 max-w-xl text-night/70">
      Có thể đường dẫn đã thay đổi trong hành trình làm mới Đồng Tháp. Hãy trở về trang chủ để tiếp tục khám phá nhé.
    </p>
    <Link
      to="/"
      className="mt-6 rounded-full bg-night px-6 py-3 text-sm font-semibold text-white"
    >
      Về trang chủ
    </Link>
  </section>
);

export default NotFoundPage;
