# Đồng Tháp Travel

Website giới thiệu du lịch tỉnh Đồng Tháp — địa điểm, ẩm thực, blog trải nghiệm và trang quản trị nội dung. Full-stack monorepo: **React 18 + TypeScript** (frontend) và **Node.js/Express + MongoDB** (backend).

**Demo:**
- Frontend: [csn-dongthaptravel-react.vercel.app](https://csn-dongthaptravel-react.vercel.app) *(cập nhật URL thực tế sau khi deploy)*
- Backend API: [csn-dongthaptravel-react.onrender.com](https://csn-dongthaptravel-react.onrender.com)

## Mục lục

- [Kiến trúc](#kiến-trúc)
- [Công nghệ](#công-nghệ)
- [Bắt đầu nhanh](#bắt-đầu-nhanh)
- [Cấu hình môi trường](#cấu-hình-môi-trường)
- [Scripts](#scripts)
- [API Reference](#api-reference)
- [Deploy](#deploy)
- [Cấu trúc thư mục](#cấu-trúc-thư-mục)

## Kiến trúc

```
csn-dongthaptravel-react/
├── backend/     # REST API — Express 5, Mongoose, JWT auth
├── frontend/    # SPA — React 18, Vite, TailwindCSS v4
├── render.yaml  # Blueprint deploy backend lên Render
└── package.json # npm workspaces (chạy cả 2 app cùng lúc)
```

Frontend gọi backend qua REST API (Axios + React Query). Backend expose API dưới `/api`, phục vụ ảnh upload tĩnh dưới `/uploads`, xác thực bằng JWT (Bearer token), phân quyền `user`/`admin`.

## Công nghệ

**Frontend**
- React 18 + TypeScript, Vite 7
- TailwindCSS v4 (`@tailwindcss/vite`)
- React Router 7, TanStack Query 5
- Framer Motion, React Markdown, React Helmet Async

**Backend**
- Node.js, Express 5
- MongoDB + Mongoose
- JWT (jsonwebtoken), bcryptjs
- Multer (upload ảnh), Helmet, CORS, Morgan

## Bắt đầu nhanh

Yêu cầu: Node.js ≥ 18, một MongoDB URI (local hoặc [MongoDB Atlas](https://www.mongodb.com/atlas)).

```bash
# 1. Cài đặt dependencies cho cả 2 workspace
npm run install:all

# 2. Cấu hình biến môi trường (xem chi tiết bên dưới)
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# 3. (Tuỳ chọn) Seed dữ liệu mẫu Đồng Tháp
npm run seed

# 4. (Tuỳ chọn) Tạo tài khoản admin mặc định
node backend/src/scripts/createAdmin.js

# 5. Chạy cả backend + frontend song song
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5001/api
- Health check: http://localhost:5001/api/health

## Cấu hình môi trường

### `backend/.env`

| Biến | Mô tả |
|---|---|
| `PORT` | Cổng chạy API (mặc định `5001`) |
| `MONGO_URI` | Connection string MongoDB |
| `JWT_SECRET` | Chuỗi bí mật ký JWT — **bắt buộc đổi** trước khi lên production |
| `CLIENT_URL` | Danh sách domain frontend được phép gọi API (CORS), cách nhau bởi dấu phẩy |

### `frontend/.env`

| Biến | Mô tả |
|---|---|
| `VITE_API_URL` | Base URL của backend API, ví dụ `http://localhost:5001/api` |

## Scripts

Chạy từ thư mục gốc (npm workspaces):

| Lệnh | Mô tả |
|---|---|
| `npm run dev` | Chạy backend + frontend song song (dev mode) |
| `npm run dev:backend` | Chỉ chạy backend (nodemon) |
| `npm run dev:frontend` | Chỉ chạy frontend (Vite) |
| `npm run build` | Build frontend cho production (`frontend/dist`) |
| `npm run start` | Chạy backend ở chế độ production |
| `npm run seed` | Seed dữ liệu mẫu (địa điểm, blog, món ăn, user) |
| `npm run seed -- --clear` | Xoá toàn bộ dữ liệu đã seed |
| `npm run install:all` | Cài dependencies cho cả backend và frontend |

## API Reference

Base path: `/api`

### Auth (`/auth`)
| Method | Endpoint | Quyền |
|---|---|---|
| POST | `/auth/register` | Public |
| POST | `/auth/login` | Public |
| POST | `/auth/admin/login` | Public (chỉ trả token nếu role = admin) |
| GET | `/auth/profile` | Đã đăng nhập |
| PUT | `/auth/profile` | Đã đăng nhập |

### Địa điểm, Blog, Ẩm thực (public)
| Method | Endpoint |
|---|---|
| GET | `/places`, `/places/slug/:slug` |
| GET | `/blogs`, `/blogs/slug/:slug` |
| GET | `/foods`, `/foods/slug/:slug` |

### Bình luận (`/comments`)
| Method | Endpoint | Quyền |
|---|---|---|
| GET | `/comments/:blogId` | Public |
| POST | `/comments/:blogId` | Đã đăng nhập |
| DELETE | `/comments/:id` | Chủ bình luận hoặc admin |

### Yêu thích (`/users`)
| Method | Endpoint | Quyền |
|---|---|---|
| GET | `/users/favorites` | Đã đăng nhập |
| POST/DELETE | `/users/favorites/:blogId` | Đã đăng nhập |

### Upload & Admin
| Method | Endpoint | Quyền |
|---|---|---|
| POST | `/upload` | Admin (ảnh, tối đa 5MB) |
| `/admin/*` | Dashboard, CRUD users/blogs/places/foods | Admin only |

## Deploy

Dự án được cấu hình sẵn để deploy backend trên **Render** và frontend trên **Vercel**.

### Backend — Render
1. New → Blueprint → chọn repo (Render đọc [`render.yaml`](render.yaml)).
2. Nhập biến môi trường: `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`.
3. Trong **MongoDB Atlas → Network Access**, allowlist `0.0.0.0/0` (Render không có IP tĩnh).

> ⚠️ Render free tier có ổ đĩa tạm thời (ephemeral) — ảnh upload qua `/api/upload` sẽ mất khi service redeploy/restart. Cân nhắc dùng Cloudinary/S3 nếu cần lưu trữ lâu dài.

### Frontend — Vercel
1. New Project → Root Directory = `frontend`.
2. Vercel tự nhận Vite; thêm biến môi trường `VITE_API_URL` trỏ tới backend Render.
3. File [`frontend/vercel.json`](frontend/vercel.json) đã cấu hình rewrite cho client-side routing (React Router).

Sau khi có URL frontend, quay lại cập nhật `CLIENT_URL` trên Render để CORS chấp nhận domain đó.

## Cấu trúc thư mục

<details>
<summary>Xem chi tiết</summary>

```
backend/src/
├── config/db.js           # Kết nối MongoDB
├── controllers/            # Business logic từng resource
├── middleware/              # Auth (JWT), error handler
├── models/                  # Mongoose schemas: User, Blog, Place, Food, Comment
├── routes/                  # Route definitions
├── data/seed.js             # Dữ liệu mẫu Đồng Tháp
├── scripts/createAdmin.js   # Tạo/cập nhật tài khoản admin
└── server.js / app.js       # Entry point

frontend/src/
├── components/               # Card, layout, protected route
├── context/AuthContext.tsx   # State đăng nhập, token
├── hooks/useAuth.ts
├── lib/api.ts                # Axios client + API modules
├── pages/                    # Route pages (public + admin)
└── types/                    # TypeScript interfaces dùng chung
```

</details>

## Bản quyền

© 2026 Đồng Tháp Studio. Dự án phục vụ mục đích học tập/đồ án.
