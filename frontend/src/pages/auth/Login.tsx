import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useAuth } from '../../hooks/useAuth';

const LoginPage = () => {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: { pathname?: string } })?.from?.pathname || '/ho-so';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setError('');
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError('Đăng nhập thất bại, vui lòng kiểm tra lại thông tin.');
      console.error(err);
    }
  };

  return (
    <>
      <Helmet>
        <title>Đăng nhập | Đồng Tháp Studio</title>
      </Helmet>
      <section className="mx-auto flex min-h-[80vh] max-w-4xl flex-col justify-center px-4 py-16">
        <div className="rounded-[32px] border-2 border-black bg-white p-8 shadow-soft">
          <p className="text-sm uppercase tracking-[0.4em] text-black">Chào mừng</p>
          <h1 className="mt-2 font-display text-3xl text-black">Đăng nhập tài khoản</h1>
          <p className="mt-2 text-sm text-black">
            Lưu bài viết yêu thích, bình luận và nhận bản tin lễ hội Đồng Tháp.
          </p>

          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="text-sm font-medium text-black">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-3 text-sm text-black placeholder:text-black/50"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-black">Mật khẩu</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-3 text-sm text-black placeholder:text-black/50"
                required
              />
            </div>

            {error && <p className="text-sm text-black">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full border-2 border-black bg-black px-4 py-3 text-sm font-semibold text-white disabled:opacity-60"
            >
              {loading ? 'Đang xử lý...' : 'Đăng nhập'}
            </button>
          </form>

          <p className="mt-6 text-sm text-black">
            Chưa có tài khoản?{' '}
            <Link to="/dang-ky" className="font-semibold text-black underline">
              Đăng ký ngay
            </Link>
          </p>
        </div>
      </section>
    </>
  );
};

export default LoginPage;
