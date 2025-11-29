# Đồng Tháp Studio – Land of Timeless Wonder

Website giới thiệu du lịch tỉnh Đồng Tháp với màu sắc trắng – xanh lá – hồng sen, thiết kế React 18 + TailwindCSS v4, backend NodeJS/Express + MongoDB.

## Kiến trúc

```
donthap_travel/
├── backend/          # API Express, Mongo models, seed script
└── frontend/         # React 18 + Vite + Tailwind v4 + Framer Motion
```

### Công nghệ chính
- **Frontend**: React 18, Vite, TailwindCSS v4 (@tailwindcss/vite), Framer Motion, React Router, React Query, React Helmet Async, React Markdown.
- **Backend**: NodeJS, ExpressJS 5, MongoDB/Mongoose, JWT, Multer upload hình, Express Validator.
- **Màu sắc chủ đạo**: `#ffffff` (trắng), `#1c7c54` (xanh lá tre), `#f9388d` (hồng sen).

## Backend

1. Cấu hình ENV:
   ```bash
   cd backend
   cp .env.example .env
   # cập nhật MONGO_URI, JWT_SECRET, CLIENT_URL
   ```
2. Cài đặt & chạy dev server:
   ```bash
   npm install
   npm run dev
   ```
3. Seed dữ liệu mẫu Đồng Tháp:
   ```bash
   npm run seed        # insert mẫu
   npm run seed -- --clear   # xoá dữ liệu
   ```
4. API chính:
   - `POST /api/auth/register | login` – JWT
   - `GET/PUT /api/auth/profile`
   - `GET /api/places`, `GET /api/places/slug/:slug`, CRUD admin
   - `GET /api/blogs`, `GET /api/blogs/slug/:slug`, CRUD admin
   - `GET/POST /api/comments/:blogId`
   - `GET/POST/DELETE /api/users/favorites/:blogId`
   - `POST /api/upload` – upload ảnh (multer, lưu trong `uploads/`).

Collections: `User`, `Blog`, `Place`, `Comment` với dữ liệu mẫu Tràm Chim, Sa Đéc, Xẻo Quýt, Đồng Sen...

## Frontend

1. ENV:
   ```bash
   cd frontend
   cp .env.example .env
   # VITE_API_URL=: http://localhost:5000/api
   ```
2. Cài đặt & chạy dev:
   ```bash
   npm install
   npm run dev
   ```
3. Tính năng:
   - Trang chủ banner animation, stats, section giới thiệu slogan "Thuần khiết như hồn sen".
   - Trang giới thiệu lịch sử – timeline.
   - Danh mục địa điểm (Tràm Chim, Sa Đéc, Xẻo Quýt, Đồng Sen...), lọc category/district, trang chi tiết kèm bản đồ, giờ mở cửa, giá vé.
   - Blog + trang chi tiết (Markdown), lưu bài viết yêu thích, bình luận.
   - Trang ẩm thực với món nổi bật (hủ tiếu Sa Đéc, vịt tiềm, bún cá...)
   - Auth (đăng ký/đăng nhập JWT, trang hồ sơ, danh sách bài viết lưu).
   - SEO: React Helmet, meta cho từng trang.
   - Hiệu ứng: Framer Motion, gradient noise, responsive mobile-first.

## Dev tips
- Tailwind v4 dùng `@tailwindcss/vite`, style import ngay trong `src/index.css`.
- React Query quản lý cache API, Axios cấu hình trong `src/lib/api.ts`.
- Có thể đổi palette ở `tailwind.config.ts` và `src/index.css`.

## Scripts nhanh
- `backend:npm run dev` – Express + Mongo
- `frontend:npm run dev` – React app
- `backend:npm run seed` – seed data đặc sản Đồng Tháp

Chúc bạn xây dựng thêm nhiều trải nghiệm số cho miền đất sen hồng! 🌸
