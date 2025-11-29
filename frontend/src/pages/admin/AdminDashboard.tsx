import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useAuth } from '../../hooks/useAuth';
import { AdminApi } from '../../lib/api';
import type { User, Blog, Place, Food } from '../../types';

type Tab = 'dashboard' | 'users' | 'blogs' | 'places' | 'foods';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await AdminApi.getStats();
        setStats(data);
      } catch (err) {
        console.error('Failed to load stats:', err);
      } finally {
        setLoading(false);
      }
    };

    if (activeTab === 'dashboard') {
      loadStats();
    }
  }, [activeTab]);

  const handleLogout = () => {
    logout();
    window.location.href = '/admin/login';
  };

  return (
    <>
      <Helmet>
        <title>Admin Dashboard | Đồng Tháp Studio</title>
      </Helmet>
      <div className="min-h-screen bg-gradient-to-b from-white via-rose-50/60 to-bamboo-50/60">
        {/* Header */}
        <header className="border-b-2 border-black bg-white">
          <div className="mx-auto max-w-7xl px-4 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-display text-2xl font-bold text-black">Admin Dashboard</h1>
                <p className="text-sm text-black/70">Xin chào, {user?.name}</p>
              </div>
              <button
                onClick={handleLogout}
                className="rounded-full border-2 border-black bg-white px-4 py-2 text-sm font-semibold text-black transition-colors hover:bg-black hover:text-white"
              >
                Đăng xuất
              </button>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-4 py-8">
          {/* Tabs */}
          <div className="mb-8 flex gap-2 border-b-2 border-black">
            {(['dashboard', 'users', 'blogs', 'places', 'foods'] as Tab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 text-sm font-semibold uppercase tracking-wider transition-colors ${
                  activeTab === tab
                    ? 'border-b-4 border-black text-black'
                    : 'text-black/50 hover:text-black'
                }`}
              >
                {tab === 'dashboard' ? 'Tổng quan' : tab === 'users' ? 'Người dùng' : tab === 'blogs' ? 'Bài viết' : tab === 'places' ? 'Địa điểm' : 'Ẩm thực'}
              </button>
            ))}
          </div>

          {/* Content */}
          <div>
            {activeTab === 'dashboard' && <DashboardTab stats={stats} loading={loading} />}
            {activeTab === 'users' && <UsersTab />}
            {activeTab === 'blogs' && <BlogsTab />}
            {activeTab === 'places' && <PlacesTab />}
            {activeTab === 'foods' && <FoodsTab />}
          </div>
        </div>
      </div>
    </>
  );
};

// Dashboard Tab
const DashboardTab = ({ stats, loading }: { stats: any; loading: boolean }) => {
  if (loading) {
    return <div className="text-center py-12">Đang tải...</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard title="Tổng người dùng" value={stats?.users || 0} />
      <StatCard title="Tổng bài viết" value={stats?.blogs || 0} />
      <StatCard title="Bài viết đã xuất bản" value={stats?.publishedBlogs || 0} />
      <StatCard title="Tổng địa điểm" value={stats?.places || 0} />
      <StatCard title="Tổng món ăn" value={stats?.foods || 0} />
    </div>
  );
};

const StatCard = ({ title, value }: { title: string; value: number }) => (
  <div className="rounded-2xl border-2 border-black bg-white p-6">
    <p className="text-sm text-black/70">{title}</p>
    <p className="mt-2 font-display text-3xl font-bold text-black">{value}</p>
  </div>
);

// Users Tab
const UsersTab = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  useEffect(() => {
    loadUsers();
  }, [search]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const data = await AdminApi.getUsers({ search });
      setUsers(data);
    } catch (err) {
      console.error('Failed to load users:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Bạn có chắc chắn muốn xóa người dùng này?')) return;
    try {
      await AdminApi.deleteUser(id);
      loadUsers();
    } catch (err) {
      alert('Xóa thất bại');
    }
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setShowForm(true);
  };

  if (loading) {
    return <div className="text-center py-12">Đang tải...</div>;
  }

  return (
    <div>
      <div className="mb-4 flex gap-4">
        <input
          type="text"
          placeholder="Tìm kiếm người dùng..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
        />
        <button
          onClick={() => {
            setEditingUser(null);
            setShowForm(true);
          }}
          className="rounded-full border-2 border-black bg-black px-6 py-2 text-sm font-semibold text-white"
        >
          + Thêm người dùng
        </button>
      </div>

      {showForm && (
        <UserForm
          user={editingUser}
          onClose={() => {
            setShowForm(false);
            setEditingUser(null);
          }}
          onSuccess={loadUsers}
        />
      )}

      <div className="space-y-2">
        {users.map((user) => (
          <div
            key={user._id}
            className="flex items-center justify-between rounded-2xl border-2 border-black bg-white p-4"
          >
            <div>
              <p className="font-semibold text-black">{user.name}</p>
              <p className="text-sm text-black/70">{user.email}</p>
              <span className="mt-1 inline-block rounded-full bg-black px-2 py-1 text-xs text-white">
                {user.role}
              </span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(user)}
                className="rounded-full border-2 border-black bg-white px-4 py-2 text-sm font-semibold text-black"
              >
                Sửa
              </button>
              <button
                onClick={() => handleDelete(user._id!)}
                className="rounded-full border-2 border-red-500 bg-white px-4 py-2 text-sm font-semibold text-red-500"
              >
                Xóa
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Blogs Tab
const BlogsTab = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingBlog, setEditingBlog] = useState<Blog | null>(null);

  useEffect(() => {
    loadBlogs();
  }, [search, status]);

  const loadBlogs = async () => {
    try {
      setLoading(true);
      const data = await AdminApi.getBlogs({ search, status });
      setBlogs(data);
    } catch (err) {
      console.error('Failed to load blogs:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Bạn có chắc chắn muốn xóa bài viết này?')) return;
    try {
      await AdminApi.deleteBlog(id);
      loadBlogs();
    } catch (err) {
      alert('Xóa thất bại');
    }
  };

  const handleEdit = (blog: Blog) => {
    setEditingBlog(blog);
    setShowForm(true);
  };

  if (loading) {
    return <div className="text-center py-12">Đang tải...</div>;
  }

  return (
    <div>
      <div className="mb-4 flex gap-4">
        <input
          type="text"
          placeholder="Tìm kiếm bài viết..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
        >
          <option value="">Tất cả</option>
          <option value="published">Đã xuất bản</option>
          <option value="draft">Bản nháp</option>
        </select>
        <button
          onClick={() => {
            setEditingBlog(null);
            setShowForm(true);
          }}
          className="rounded-full border-2 border-black bg-black px-6 py-2 text-sm font-semibold text-white"
        >
          + Thêm bài viết
        </button>
      </div>

      {showForm && (
        <BlogForm
          blog={editingBlog}
          onClose={() => {
            setShowForm(false);
            setEditingBlog(null);
          }}
          onSuccess={loadBlogs}
        />
      )}

      <div className="space-y-2">
        {blogs.map((blog) => (
          <div
            key={blog._id}
            className="flex items-center justify-between rounded-2xl border-2 border-black bg-white p-4"
          >
            <div className="flex-1">
              <p className="font-semibold text-black">{blog.title}</p>
              <p className="text-sm text-black/70">{blog.excerpt}</p>
              <div className="mt-2 flex gap-2">
                <span className="rounded-full bg-black px-2 py-1 text-xs text-white">
                  {blog.status}
                </span>
                {blog.featured && (
                  <span className="rounded-full bg-yellow-500 px-2 py-1 text-xs text-white">
                    Nổi bật
                  </span>
                )}
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(blog)}
                className="rounded-full border-2 border-black bg-white px-4 py-2 text-sm font-semibold text-black"
              >
                Sửa
              </button>
              <button
                onClick={() => handleDelete(blog._id!)}
                className="rounded-full border-2 border-red-500 bg-white px-4 py-2 text-sm font-semibold text-red-500"
              >
                Xóa
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Places Tab
const PlacesTab = () => {
  const [places, setPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingPlace, setEditingPlace] = useState<Place | null>(null);

  useEffect(() => {
    loadPlaces();
  }, [search]);

  const loadPlaces = async () => {
    try {
      setLoading(true);
      const data = await AdminApi.getPlaces({ search });
      setPlaces(data);
    } catch (err) {
      console.error('Failed to load places:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Bạn có chắc chắn muốn xóa địa điểm này?')) return;
    try {
      await AdminApi.deletePlace(id);
      loadPlaces();
    } catch (err) {
      alert('Xóa thất bại');
    }
  };

  const handleEdit = (place: Place) => {
    setEditingPlace(place);
    setShowForm(true);
  };

  if (loading) {
    return <div className="text-center py-12">Đang tải...</div>;
  }

  return (
    <div>
      <div className="mb-4 flex gap-4">
        <input
          type="text"
          placeholder="Tìm kiếm địa điểm..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
        />
        <button
          onClick={() => {
            setEditingPlace(null);
            setShowForm(true);
          }}
          className="rounded-full border-2 border-black bg-black px-6 py-2 text-sm font-semibold text-white"
        >
          + Thêm địa điểm
        </button>
      </div>

      {showForm && (
        <PlaceForm
          place={editingPlace}
          onClose={() => {
            setShowForm(false);
            setEditingPlace(null);
          }}
          onSuccess={loadPlaces}
        />
      )}

      <div className="space-y-2">
        {places.map((place) => (
          <div
            key={place._id}
            className="flex items-center justify-between rounded-2xl border-2 border-black bg-white p-4"
          >
            <div>
              <p className="font-semibold text-black">{place.name}</p>
              <p className="text-sm text-black/70">{place.summary}</p>
              <span className="mt-1 inline-block rounded-full bg-black px-2 py-1 text-xs text-white">
                {place.category}
              </span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(place)}
                className="rounded-full border-2 border-black bg-white px-4 py-2 text-sm font-semibold text-black"
              >
                Sửa
              </button>
              <button
                onClick={() => handleDelete(place._id!)}
                className="rounded-full border-2 border-red-500 bg-white px-4 py-2 text-sm font-semibold text-red-500"
              >
                Xóa
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Foods Tab
const FoodsTab = () => {
  const [foods, setFoods] = useState<Food[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingFood, setEditingFood] = useState<Food | null>(null);

  useEffect(() => {
    loadFoods();
  }, [search]);

  const loadFoods = async () => {
    try {
      setLoading(true);
      const data = await AdminApi.getFoods({ search });
      setFoods(data);
    } catch (err) {
      console.error('Failed to load foods:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Bạn có chắc chắn muốn xóa món ăn này?')) return;
    try {
      await AdminApi.deleteFood(id);
      loadFoods();
    } catch (err) {
      alert('Xóa thất bại');
    }
  };

  const handleEdit = (food: Food) => {
    setEditingFood(food);
    setShowForm(true);
  };

  if (loading) {
    return <div className="text-center py-12">Đang tải...</div>;
  }

  return (
    <div>
      <div className="mb-4 flex gap-4">
        <input
          type="text"
          placeholder="Tìm kiếm món ăn..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
        />
        <button
          onClick={() => {
            setEditingFood(null);
            setShowForm(true);
          }}
          className="rounded-full border-2 border-black bg-black px-6 py-2 text-sm font-semibold text-white"
        >
          + Thêm món ăn
        </button>
      </div>

      {showForm && (
        <FoodForm
          food={editingFood}
          onClose={() => {
            setShowForm(false);
            setEditingFood(null);
          }}
          onSuccess={loadFoods}
        />
      )}

      <div className="space-y-2">
        {foods.map((food) => (
          <div
            key={food._id}
            className="flex items-center justify-between rounded-2xl border-2 border-black bg-white p-4"
          >
            <div>
              <p className="font-semibold text-black">{food.name}</p>
              <p className="text-sm text-black/70">{food.summary}</p>
              <div className="mt-2 flex gap-2">
                <span className="rounded-full bg-black px-2 py-1 text-xs text-white">
                  {food.category}
                </span>
                {food.region && (
                  <span className="rounded-full bg-gray-500 px-2 py-1 text-xs text-white">
                    {food.region}
                  </span>
                )}
                {food.featured && (
                  <span className="rounded-full bg-yellow-500 px-2 py-1 text-xs text-white">
                    Nổi bật
                  </span>
                )}
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(food)}
                className="rounded-full border-2 border-black bg-white px-4 py-2 text-sm font-semibold text-black"
              >
                Sửa
              </button>
              <button
                onClick={() => handleDelete(food._id!)}
                className="rounded-full border-2 border-red-500 bg-white px-4 py-2 text-sm font-semibold text-red-500"
              >
                Xóa
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Form Components
const UserForm = ({
  user,
  onClose,
  onSuccess,
}: {
  user: User | null;
  onClose: () => void;
  onSuccess: () => void;
}) => {
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    role: user?.role || 'user',
    password: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      if (user?._id) {
        await AdminApi.updateUser(user._id, formData);
      } else {
        // For new users, password is required
        if (!formData.password) {
          alert('Vui lòng nhập mật khẩu');
          return;
        }
        await AdminApi.createUser(formData);
      }
      onSuccess();
      onClose();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Có lỗi xảy ra');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-2xl rounded-2xl border-2 border-black bg-white p-6">
        <h2 className="mb-4 font-display text-2xl font-bold text-black">
          {user ? 'Sửa người dùng' : 'Thêm người dùng'}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-black">Tên</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium text-black">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium text-black">Vai trò</label>
            <select
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value as 'user' | 'admin' })}
              className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-black">
              Mật khẩu {user ? '(để trống nếu không đổi)' : '*'}
            </label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
              required={!user}
            />
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 rounded-full border-2 border-black bg-black px-4 py-2 text-sm font-semibold text-white"
            >
              {loading ? 'Đang xử lý...' : 'Lưu'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-full border-2 border-black bg-white px-4 py-2 text-sm font-semibold text-black"
            >
              Hủy
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const BlogForm = ({
  blog,
  onClose,
  onSuccess,
}: {
  blog: Blog | null;
  onClose: () => void;
  onSuccess: () => void;
}) => {
  const [formData, setFormData] = useState({
    title: blog?.title || '',
    excerpt: blog?.excerpt || '',
    content: blog?.content || '',
    tags: blog?.tags?.join(', ') || '',
    status: blog?.status || 'draft',
    featured: blog?.featured || false,
    thumbnail: blog?.thumbnail || '',
    heroImage: blog?.heroImage || '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      const payload = {
        ...formData,
        tags: formData.tags.split(',').map((t) => t.trim()).filter(Boolean),
      };
      if (blog?._id) {
        await AdminApi.updateBlog(blog._id, payload);
      } else {
        await AdminApi.createBlog(payload);
      }
      onSuccess();
      onClose();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Có lỗi xảy ra');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border-2 border-black bg-white p-6">
        <h2 className="mb-4 font-display text-2xl font-bold text-black">
          {blog ? 'Sửa bài viết' : 'Thêm bài viết'}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-black">Tiêu đề *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium text-black">Mô tả ngắn *</label>
            <textarea
              value={formData.excerpt}
              onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
              className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
              rows={2}
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium text-black">Nội dung *</label>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
              rows={10}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-black">Tags (phân cách bằng dấu phẩy)</label>
              <input
                type="text"
                value={formData.tags}
                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-black">Trạng thái</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
              >
                <option value="draft">Bản nháp</option>
                <option value="published">Đã xuất bản</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-black">Thumbnail URL</label>
              <input
                type="text"
                value={formData.thumbnail}
                onChange={(e) => setFormData({ ...formData, thumbnail: e.target.value })}
                className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-black">Hero Image URL</label>
              <input
                type="text"
                value={formData.heroImage}
                onChange={(e) => setFormData({ ...formData, heroImage: e.target.value })}
                className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                className="rounded border-2 border-black"
              />
              <span className="text-sm font-medium text-black">Bài viết nổi bật</span>
            </label>
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 rounded-full border-2 border-black bg-black px-4 py-2 text-sm font-semibold text-white"
            >
              {loading ? 'Đang xử lý...' : 'Lưu'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-full border-2 border-black bg-white px-4 py-2 text-sm font-semibold text-black"
            >
              Hủy
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const PlaceForm = ({
  place,
  onClose,
  onSuccess,
}: {
  place: Place | null;
  onClose: () => void;
  onSuccess: () => void;
}) => {
  const [formData, setFormData] = useState({
    name: place?.name || '',
    summary: place?.summary || '',
    description: place?.description || '',
    category: place?.category || '',
    district: place?.district || '',
    address: place?.address || '',
    openHours: place?.openHours || '',
    ticketPrice: place?.ticketPrice || '',
    bestTime: place?.bestTime || '',
    heroImage: place?.heroImage || '',
    gallery: place?.gallery?.join('\n') || '',
    mapEmbed: place?.mapEmbed || '',
    amenities: place?.amenities?.join(', ') || '',
    experiences: place?.experiences?.join(', ') || '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      const payload = {
        ...formData,
        gallery: formData.gallery.split('\n').filter(Boolean),
        amenities: formData.amenities.split(',').map((t) => t.trim()).filter(Boolean),
        experiences: formData.experiences.split(',').map((t) => t.trim()).filter(Boolean),
      };
      if (place?._id) {
        await AdminApi.updatePlace(place._id, payload);
      } else {
        await AdminApi.createPlace(payload);
      }
      onSuccess();
      onClose();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Có lỗi xảy ra');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border-2 border-black bg-white p-6">
        <h2 className="mb-4 font-display text-2xl font-bold text-black">
          {place ? 'Sửa địa điểm' : 'Thêm địa điểm'}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-black">Tên địa điểm *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-black">Danh mục *</label>
              <input
                type="text"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
                required
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-black">Mô tả ngắn *</label>
            <textarea
              value={formData.summary}
              onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
              className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
              rows={2}
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium text-black">Mô tả chi tiết *</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
              rows={6}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-black">Quận/Huyện</label>
              <input
                type="text"
                value={formData.district}
                onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-black">Địa chỉ</label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium text-black">Giờ mở cửa</label>
              <input
                type="text"
                value={formData.openHours}
                onChange={(e) => setFormData({ ...formData, openHours: e.target.value })}
                className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-black">Giá vé</label>
              <input
                type="text"
                value={formData.ticketPrice}
                onChange={(e) => setFormData({ ...formData, ticketPrice: e.target.value })}
                className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-black">Thời gian tốt nhất</label>
              <input
                type="text"
                value={formData.bestTime}
                onChange={(e) => setFormData({ ...formData, bestTime: e.target.value })}
                className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-black">Hero Image URL</label>
            <input
              type="text"
              value={formData.heroImage}
              onChange={(e) => setFormData({ ...formData, heroImage: e.target.value })}
              className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-black">Gallery URLs (mỗi URL một dòng)</label>
            <textarea
              value={formData.gallery}
              onChange={(e) => setFormData({ ...formData, gallery: e.target.value })}
              className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
              rows={3}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-black">Map Embed</label>
            <input
              type="text"
              value={formData.mapEmbed}
              onChange={(e) => setFormData({ ...formData, mapEmbed: e.target.value })}
              className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-black">Tiện ích (phân cách bằng dấu phẩy)</label>
              <input
                type="text"
                value={formData.amenities}
                onChange={(e) => setFormData({ ...formData, amenities: e.target.value })}
                className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-black">Trải nghiệm (phân cách bằng dấu phẩy)</label>
              <input
                type="text"
                value={formData.experiences}
                onChange={(e) => setFormData({ ...formData, experiences: e.target.value })}
                className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 rounded-full border-2 border-black bg-black px-4 py-2 text-sm font-semibold text-white"
            >
              {loading ? 'Đang xử lý...' : 'Lưu'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-full border-2 border-black bg-white px-4 py-2 text-sm font-semibold text-black"
            >
              Hủy
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const FoodForm = ({
  food,
  onClose,
  onSuccess,
}: {
  food: Food | null;
  onClose: () => void;
  onSuccess: () => void;
}) => {
  const [formData, setFormData] = useState({
    name: food?.name || '',
    summary: food?.summary || '',
    description: food?.description || '',
    category: food?.category || '',
    priceRange: food?.priceRange || '',
    location: food?.location || '',
    specialty: food?.specialty || '',
    region: food?.region || '',
    image: food?.image || '',
    heroImage: food?.heroImage || '',
    gallery: food?.gallery?.join('\n') || '',
    ingredients: food?.ingredients?.join(', ') || '',
    cookingMethod: food?.cookingMethod || '',
    servingSize: food?.servingSize || '',
    tags: food?.tags?.join(', ') || '',
    featured: food?.featured || false,
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      const payload = {
        ...formData,
        gallery: formData.gallery.split('\n').filter(Boolean),
        ingredients: formData.ingredients.split(',').map((t) => t.trim()).filter(Boolean),
        tags: formData.tags.split(',').map((t) => t.trim()).filter(Boolean),
      };
      if (food?._id) {
        await AdminApi.updateFood(food._id, payload);
      } else {
        await AdminApi.createFood(payload);
      }
      onSuccess();
      onClose();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Có lỗi xảy ra');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border-2 border-black bg-white p-6">
        <h2 className="mb-4 font-display text-2xl font-bold text-black">
          {food ? 'Sửa món ăn' : 'Thêm món ăn'}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-black">Tên món ăn *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-black">Danh mục *</label>
              <input
                type="text"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
                placeholder="món chính, món phụ, đồ uống..."
                required
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-black">Mô tả ngắn *</label>
            <textarea
              value={formData.summary}
              onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
              className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
              rows={2}
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium text-black">Mô tả chi tiết *</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
              rows={6}
              required
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium text-black">Khoảng giá</label>
              <input
                type="text"
                value={formData.priceRange}
                onChange={(e) => setFormData({ ...formData, priceRange: e.target.value })}
                className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
                placeholder="giá rẻ, trung bình, cao cấp"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-black">Vùng miền</label>
              <input
                type="text"
                value={formData.region}
                onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
                placeholder="Bắc, Trung, Nam"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-black">Địa điểm nổi tiếng</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-black">Đặc sản</label>
            <input
              type="text"
              value={formData.specialty}
              onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
              className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-black">Image URL</label>
              <input
                type="text"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-black">Hero Image URL</label>
              <input
                type="text"
                value={formData.heroImage}
                onChange={(e) => setFormData({ ...formData, heroImage: e.target.value })}
                className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-black">Gallery URLs (mỗi URL một dòng)</label>
            <textarea
              value={formData.gallery}
              onChange={(e) => setFormData({ ...formData, gallery: e.target.value })}
              className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
              rows={3}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-black">Nguyên liệu (phân cách bằng dấu phẩy)</label>
            <input
              type="text"
              value={formData.ingredients}
              onChange={(e) => setFormData({ ...formData, ingredients: e.target.value })}
              className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-black">Phương pháp nấu</label>
              <input
                type="text"
                value={formData.cookingMethod}
                onChange={(e) => setFormData({ ...formData, cookingMethod: e.target.value })}
                className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-black">Khẩu phần</label>
              <input
                type="text"
                value={formData.servingSize}
                onChange={(e) => setFormData({ ...formData, servingSize: e.target.value })}
                className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-black">Tags (phân cách bằng dấu phẩy)</label>
            <input
              type="text"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              className="mt-2 w-full rounded-2xl border-2 border-black bg-white px-4 py-2 text-sm"
            />
          </div>
          <div>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                className="rounded border-2 border-black"
              />
              <span className="text-sm font-medium text-black">Món ăn nổi bật</span>
            </label>
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 rounded-full border-2 border-black bg-black px-4 py-2 text-sm font-semibold text-white"
            >
              {loading ? 'Đang xử lý...' : 'Lưu'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-full border-2 border-black bg-white px-4 py-2 text-sm font-semibold text-black"
            >
              Hủy
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminDashboard;

