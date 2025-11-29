import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useAuth } from '../../hooks/useAuth';

const RegisterPage = () => {
  const { register, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setError('');
      await register(form);
      navigate('/ho-so');
    } catch (err) {
      console.error(err);
      setError('Không thể tạo tài khoản, vui lòng thử lại.');
    }
  };

  return (
    <>
      <Helmet>
        <title>Đăng ký | Đồng Tháp Studio</title>
      </Helmet>
      <section className="mx-auto flex min-h-[80vh] max-w-4xl flex-col justify-center px-4 py-16">
        <div className="rounded-[32px] border-2 border-black bg-white p-8 shadow-soft">
          <p className="text-sm uppercase tracking-[0.4em] text-black">Cộng đồng sen hồng</p>
          <h1 className="mt-2 font-display text-3xl text-black">Tạo tài khoản</h1>
          <p className="mt-2 text-sm text-black">
            Kết nối với những người yêu Đồng Tháp, lưu hành trình và chia sẻ bình luận.
          </p>

          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="text-sm font-medium text-black">Họ và tên</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-3 text-sm text-black placeholder:text-black/50"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-black">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-3 text-sm text-black placeholder:text-black/50"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-black">Mật khẩu</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-3 text-sm text-black placeholder:text-black/50"
                required
                minLength={6}
              />
            </div>

            {error && <p className="text-sm text-black">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full border-2 border-black bg-black px-4 py-3 text-sm font-semibold text-white disabled:opacity-60"
            >
              {loading ? 'Đang xử lý...' : 'Đăng ký'}
            </button>
          </form>

          <p className="mt-6 text-sm text-black">
            Đã có tài khoản?{' '}
            <Link to="/dang-nhap" className="font-semibold text-black underline">
              Đăng nhập
            </Link>
          </p>
        </div>
      </section>
    </>
  );
};

export default RegisterPage;
