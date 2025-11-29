import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AdminApi } from '../../lib/api';

const AdminLoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setError('');
      setLoading(true);
      const data = await AdminApi.login({ email, password });
      
      // Save to localStorage
      localStorage.setItem('dongthap_user', JSON.stringify(data));
      if (data.token) {
        localStorage.setItem('dongthap_token', data.token);
      }
      
      // Reload to update auth context
      window.location.href = '/admin';
    } catch (err: any) {
      setError(err.response?.data?.message || 'Đăng nhập thất bại, vui lòng kiểm tra lại thông tin.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Đăng nhập Admin | Đồng Tháp Studio</title>
      </Helmet>
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-white via-rose-50/60 to-bamboo-50/60 px-4">
        <div className="w-full max-w-md">
          <div className="rounded-[32px] border-2 border-black bg-white p-8 shadow-soft">
            <div className="mb-6 text-center">
              <p className="text-sm uppercase tracking-[0.4em] text-black">Quản trị viên</p>
              <h1 className="mt-2 font-display text-3xl text-black">Đăng nhập Admin</h1>
              <p className="mt-2 text-sm text-black/70">
                Chỉ dành cho quản trị viên hệ thống
              </p>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="text-sm font-medium text-black">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-3 text-sm text-black placeholder:text-black/50"
                  placeholder="admin@example.com"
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

              {error && (
                <div className="rounded-xl border-2 border-red-500 bg-red-50 p-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full border-2 border-black bg-black px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-black/90 disabled:opacity-60"
              >
                {loading ? 'Đang xử lý...' : 'Đăng nhập'}
              </button>
            </form>

            <div className="mt-6 text-center">
              <button
                onClick={() => navigate('/')}
                className="text-sm text-black/70 underline hover:text-black"
              >
                Về trang chủ
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminLoginPage;

