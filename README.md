# SAN THUONG MAI DIEN TU - Source Code Marketplace

Sàn thương mại điện tử chuyên bán source code, được xây dựng trên nền tảng **Medusa.js** (backend) và **Next.js 14** (storefront).

## Kiến trúc

```
SAN_THUONG_MAI_DIEN_TU/
├── backend/        # Medusa.js - REST API, Admin, Business logic
├── storefront/     # Next.js 14 - Giao diện người dùng
└── docker-compose.yml
```

## Tính năng

- Bán sản phẩm số (source code, template, plugin...)
- Tìm kiếm & lọc theo danh mục, ngôn ngữ, framework
- Giỏ hàng & thanh toán (VNPay, Momo, Stripe)
- Tải file sau khi thanh toán (digital delivery)
- Đánh giá & review sản phẩm
- Dashboard quản trị (Medusa Admin)
- Multi-vendor (nhiều người bán)

## Yêu cầu hệ thống

- Node.js >= 20
- PostgreSQL >= 15
- Redis >= 7

## Cài đặt

### 1. Backend

```bash
cd backend
cp .env.template .env
# Điền thông tin DB vào .env
npm install
npx medusa db:migrate
npm run dev
```

Backend chạy tại: http://localhost:9000
Admin dashboard: http://localhost:9000/app

### 2. Storefront

```bash
cd storefront
cp .env.local.template .env.local
npm install
npm run dev
```

Storefront chạy tại: http://localhost:3000

### 3. Docker (khuyên dùng)

```bash
docker-compose up -d
```

## Công nghệ sử dụng

| Layer | Technology |
|-------|-----------|
| Backend | Medusa.js v2, TypeScript |
| Database | PostgreSQL |
| Cache | Redis |
| Storefront | Next.js 14, Tailwind CSS |
| Payment | Stripe / VNPay |
| File Storage | MinIO / AWS S3 |
| Auth | JWT + Cookie |

## Môi trường production

Xem hướng dẫn deploy tại [docs/deployment.md](docs/deployment.md)
