# Hướng dẫn sử dụng — Vĩnh Thịnh Web

Tài liệu hướng dẫn dùng **website bán hàng** (khách hàng) và **trang quản trị admin** (nhân viên / chủ cửa hàng).

---

## Mục lục

1. [Tổng quan](#1-tổng-quan)
2. [Website cửa hàng (khách hàng)](#2-website-cửa-hàng-khách-hàng)
3. [Trang quản trị Admin](#3-trang-quản-trị-admin)
4. [Triển khai & bảo trì (kỹ thuật)](#4-triển-khai--bảo-trì-kỹ-thuật)
5. [Xử lý sự cố thường gặp](#5-xử-lý-sự-cố-thường-gặp)

---

## 1. Tổng quan

| Thành phần | Mô tả |
|------------|--------|
| **Website** | Trang bán laptop, PC, màn hình, phụ kiện — xem sản phẩm, giỏ hàng, đặt hàng |
| **Admin** | Quản lý sản phẩm, xem đơn hàng, cấu hình tên/logo/liên hệ cửa hàng |
| **Firebase** | Lưu sản phẩm, đơn hàng, cấu hình cửa hàng (Firestore) và logo (Storage) |

**Chạy local (dev):**

```bash
npm install
npm start
```

Mở trình duyệt: **http://localhost:4200**

---

## 2. Website cửa hàng (khách hàng)

### 2.1. Các trang chính

| Đường dẫn | Chức năng |
|-----------|-----------|
| `/` | Trang chủ — danh sách tất cả sản phẩm |
| `/chi-tiet/:id` | Chi tiết một sản phẩm |
| `/gio-hang` | Giỏ hàng & đặt hàng |

> Đường dẫn cũ `/san-pham` và `/san-pham/:id` vẫn tự chuyển về trang chủ / chi tiết.

### 2.2. Header (thanh trên)

- **Logo + tên cửa hàng** — bấm để về trang chủ (logo lấy từ cấu hình admin nếu đã upload).
- **Ô tìm kiếm** — gõ tên/hãng sản phẩm, Enter để lọc trên trang chủ.
- **Giỏ hàng** — icon 🛒, số badge là số lượng sản phẩm trong giỏ.

### 2.3. Trang chủ

- Hiển thị **lưới sản phẩm** (ảnh, tên, giá, đánh giá, nút thêm giỏ).
- Bấm vào thẻ sản phẩm → mở **trang chi tiết**.
- Có thể lọc qua URL:
  - `/?category=laptop` — Laptop  
  - `/?category=desktop` — PC  
  - `/?category=monitor` — Màn hình  
  - `/?category=accessory` — Phụ kiện  
  - `/?q=asus` — Tìm theo từ khóa  

### 2.4. Trang chi tiết sản phẩm

- Xem ảnh, mô tả, thông số, giá, tồn kho.
- Chọn **số lượng** (+ / −).
- **Thêm vào giỏ hàng** — sản phẩm lưu trên trình duyệt (không cần đăng nhập).

### 2.5. Giỏ hàng & đặt hàng

1. Vào **Giỏ hàng** (icon 🛒 hoặc `/gio-hang`).
2. Chỉnh số lượng hoặc **xóa** từng dòng.
3. Bấm **Đặt hàng**.
4. Điền form:
   - Họ và tên *
   - Số điện thoại *
   - Địa chỉ giao hàng *
5. Bấm **Xác nhận đặt hàng**.

Đơn hàng được gửi lên **Firebase Firestore** (collection `orders`). Cửa hàng xem đơn trong admin.

**Lưu ý:** Giỏ hàng lưu trên **trình duyệt hiện tại**. Đổi máy hoặc xóa dữ liệu trình duyệt sẽ mất giỏ.

### 2.6. Footer (chân trang)

Hiển thị thông tin do admin cấu hình:

- Tên cửa hàng, mô tả, logo  
- Địa chỉ, điện thoại (bấm gọi), email (bất gửi mail), giờ làm việc  

---

## 3. Trang quản trị Admin

### 3.1. Đăng nhập

| Mục | Giá trị |
|-----|---------|
| **URL** | `/admin/login` |
| **Tên đăng nhập** | `vinh-thinh-web` |
| **Mật khẩu** | `vinhthinh@2026` |

Sau khi đăng nhập, phiên lưu trong **tab trình duyệt** (đóng tab hoặc bấm **Đăng xuất** sẽ thoát).

> **Bảo mật:** Đây là xác thực phía trình duyệt (demo). Trước khi đưa lên môi trường thật, nên đổi mật khẩu trong code hoặc chuyển sang Firebase Authentication.

### 3.2. Menu admin

Sau đăng nhập, thanh menu gồm:

| Menu | URL | Chức năng |
|------|-----|-----------|
| **Sản phẩm** | `/admin/san-pham` | Thêm / sửa / xóa sản phẩm |
| **Đơn hàng** | `/admin/don-hang` | Xem đơn khách đặt (realtime) |
| **Thông tin cửa hàng** | `/admin/cau-hinh` | Tên, logo, mô tả, liên hệ |

Nút **Về cửa hàng** — mở website khách.  
Nút **Đăng xuất** — thoát admin.

---

### 3.3. Quản lý sản phẩm

**Thêm sản phẩm**

1. Bấm **+ Thêm sản phẩm**.
2. Điền form bên phải (hoặc dưới trên mobile):
   - Tên, hãng, danh mục, giá, ảnh (URL), mô tả, thông số, tồn kho…
   - Có thể nhập **ID** tùy chọn (để trốid thì Firebase tự tạo).
3. Bấm **Lưu**.

**Sửa / Xóa**

- Trong bảng danh sách: **Sửa** → chỉnh form → **Lưu**.
- **Xóa** → xác nhận → xóa khỏi Firestore.

**Danh mục**

| Mã | Hiển thị |
|----|----------|
| `laptop` | Laptop |
| `desktop` | PC |
| `monitor` | Màn hình |
| `accessory` | Phụ kiện |

**Ảnh sản phẩm:** Hiện dùng **đường link ảnh (URL)**. Ảnh nên host trên internet (hoặc Firebase Storage) và dán URL vào ô ảnh.

---

### 3.4. Quản lý đơn hàng

Trang **Đơn hàng** liệt kê đơn từ Firestore, cập nhật **tự động** khi có đơn mới.

| Cột | Ý nghĩa |
|-----|---------|
| STT | Thứ tự |
| Khách hàng | Họ tên |
| SĐT | Số điện thoại |
| Địa chỉ | Địa chỉ giao hàng |
| Tổng tiền | Tổng đơn |
| Trạng thái | Thường là *Chờ xử lý* |
| Thời gian | Lúc khách đặt |

Bấm **Chi tiết** (nếu có) để xem từng sản phẩm trong đơn.

**Lưu ý:** Admin **không sửa / xóa** đơn trên giao diện — chỉ xem. Liên hệ khách qua SĐT để xác nhận.

---

### 3.5. Thông tin cửa hàng (cấu hình)

Trang **Thông tin cửa hàng** (`/admin/cau-hinh`):

#### Logo cửa hàng

1. Bấm **Chọn ảnh logo** (PNG, JPG, WEBP — tối đa **2MB**).
2. Xem trước bên cạnh.
3. Bấm **Lưu thay đổi** — ảnh upload lên **Firebase Storage**, link lưu Firestore.
4. **Xóa logo** — bỏ ảnh, hiển thị lại icon mặc định 💻.

Logo hiển thị trên **header** và **footer** toàn site.

#### Thương hiệu

- **Tên công ty** — header, footer, copyright.
- **Mô tả ngắn** — đoạn text dưới logo ở footer.

#### Liên hệ

- Địa chỉ, SĐT, email, giờ làm việc — hiển thị ở footer (SĐT/email có link gọi/gửi mail).

Bấm **Hoàn tác** để khôi phục dữ liệu đã lưu trên server (bỏ thay đổi chưa lưu).

---

## 4. Triển khai & bảo trì (kỹ thuật)

### 4.1. Cấu hình Firebase

File: `src/environments/environment.ts` (dev) và `environment.prod.ts` (production).

Project mặc định: **vinh-thinh-web**

### 4.2. Lệnh thường dùng

| Lệnh | Mô tả |
|------|--------|
| `npm start` | Chạy web local |
| `npm run build:prod` | Build bản production |
| `npm run firebase:rules` | Deploy quy tắc Firestore + Storage |
| `npm run firebase:deploy` | Build + deploy hosting (và có thể kèm rules tùy script) |
| `npm run firebase:deploy:all` | Build + hosting + rules |
| `npm run firebase:seed` | Nạp sản phẩm mẫu lên Firestore |

**Deploy quy tắc (bắt buộc sau khi đổi rules hoặc lỗi upload logo):**

```bash
npm run firebase:rules
```

Dùng `npx firebase` (đã cấu hình trong `package.json`) — tránh lỗi bản Firebase CLI global cũ.

### 4.3. Dữ liệu trên Firebase

| Collection / Path | Nội dung |
|-------------------|----------|
| `products` | Sản phẩm |
| `orders` | Đơn hàng khách đặt |
| `settings/company` | Tên, mô tả, logo URL, liên hệ |
| Storage `settings/logo/` | File logo upload |

---

## 5. Xử lý sự cố thường gặp

### Không lưu được logo / “Bị chặn quyền”

1. Chạy: `npm run firebase:rules`
2. Đảm bảo đã bật **Firebase Storage** trên [Firebase Console](https://console.firebase.google.com/project/vinh-thinh-web/storage).
3. Thử ảnh nhỏ hơn 2MB, định dạng PNG/JPG.

### Không lưu được thông tin cửa hàng (Firestore)

- Deploy rules: `npm run firebase:rules`
- Kiểm tra mạng và cấu hình `projectId` trong `environment.ts`.

### Sản phẩm không hiển thị

- Kiểm tra collection `products` trên Firestore có dữ liệu.
- Chạy `npm run firebase:seed` để nạp mẫu (nếu cần).

### Đơn hàng không vào admin

- Khách phải bấm **Xác nhận đặt hàng** thành công (không lỗi trên giỏ hàng).
- Kiểm tra collection `orders` trên Firestore.
- Rules phải cho phép `create` đơn (đã cấu hình trong `firestore.rules`).

### Admin không đăng nhập được

- Kiểm tra đúng tên: `vinh-thinh-web`, mật khẩu: `vinhthinh@2026`
- Thử tab ẩn danh hoặc xóa cache trình duyệt.

### Giỏ hàng trống sau khi đóng trình duyệt

- Đúng thiết kế: giỏ lưu **local trên trình duyệt**, không đồng bộ tài khoản.

---

## Phụ lục — Sơ đồ luồng nhanh

```text
Khách hàng:
  Trang chủ → Chi tiết → Thêm giỏ → Giỏ hàng → Đặt hàng → Firestore (orders)

Admin:
  Đăng nhập → Sản phẩm (CRUD) / Đơn hàng (xem) / Cấu hình (logo + liên hệ)
```

---

*Tài liệu cập nhật theo phiên bản hiện tại của dự án **web_ban_hang** (Angular 19 + Firebase).*
