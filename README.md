# Vĩnh Thịnh — Web bán hàng máy tính

Website bán laptop, PC, màn hình và phụ kiện kèm trang quản trị admin. Stack: **Angular 19**, **Firebase** (Firestore, Storage, Hosting).

## Chạy nhanh

```bash
npm install
npm start
```

Mở http://localhost:4200

## Tài liệu hướng dẫn sử dụng

📖 **[Hướng dẫn sử dụng website & admin](docs/HUONG_DAN_SU_DUNG.md)** — dành cho nhân viên / quản lý cửa hàng (tiếng Việt).

Nội dung gồm:

- Cách mua hàng, giỏ hàng, đặt hàng (khách)
- Đăng nhập admin, quản lý sản phẩm, đơn hàng, logo & liên hệ
- Deploy Firebase, xử lý lỗi thường gặp

## Admin (tóm tắt)

| | |
|--|--|
| URL | `/admin/login` |
| Tài khoản | `vinh-thinh-web` |
| Mật khẩu | `vinhthinh@2026` |

## Firebase

```bash
npm run firebase:rules          # Deploy Firestore + Storage rules
npm run firebase:deploy:all     # Build + deploy hosting + rules
npm run firebase:seed           # Nạp sản phẩm mẫu
```

Project: **vinh-thinh-web**

## Cấu trúc chính

```
src/app/
  pages/          # Trang chủ, chi tiết, giỏ hàng, admin
  components/     # Header, footer, product-card, ...
  services/       # Product, cart, order, auth, settings, storage
docs/
  HUONG_DAN_SU_DUNG.md
```

## Build production

```bash
npm run build:prod
```

Output: `dist/web_ban_hang/browser`
