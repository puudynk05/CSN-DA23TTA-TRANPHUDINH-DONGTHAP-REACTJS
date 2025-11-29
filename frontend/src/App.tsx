import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/Home';
import AboutPage from './pages/About';
import PlacesPage from './pages/Places';
import PlaceDetailPage from './pages/PlaceDetail';
import BlogsPage from './pages/Blogs';
import BlogDetailPage from './pages/BlogDetail';
import FoodPage from './pages/Food';
import FoodDetailPage from './pages/FoodDetail';
import LoginPage from './pages/auth/Login';
import RegisterPage from './pages/auth/Register';
import ProfilePage from './pages/Profile';
import NotFoundPage from './pages/NotFound';
import AdminLoginPage from './pages/admin/AdminLogin';
import AdminDashboardPage from './pages/admin/AdminDashboard';
import { Layout } from './components/layout/Layout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AdminProtectedRoute } from './components/AdminProtectedRoute';

const App = () => (
  <div className="flex min-h-screen flex-col bg-gradient-to-b from-white via-rose-50/60 to-bamboo-50/60">
    <Routes>
      {/* Admin routes without Layout */}
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route element={<AdminProtectedRoute />}>
        <Route path="/admin" element={<AdminDashboardPage />} />
      </Route>
      
      {/* Public routes with Layout */}
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/gioi-thieu" element={<AboutPage />} />
        <Route path="/dia-diem" element={<PlacesPage />} />
        <Route path="/dia-diem/:slug" element={<PlaceDetailPage />} />
        <Route path="/blog" element={<BlogsPage />} />
        <Route path="/blog/:slug" element={<BlogDetailPage />} />
        <Route path="/am-thuc" element={<FoodPage />} />
        <Route path="/am-thuc/:slug" element={<FoodDetailPage />} />
        <Route path="/dang-nhap" element={<LoginPage />} />
        <Route path="/dang-ky" element={<RegisterPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/ho-so" element={<ProfilePage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  </div>
);

export default App;
