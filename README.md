# Xuân Xuân — Website Tết nhiều trang

Website concept cho bộ quà Tết **Xuân Xuân**, dựng bằng Next.js App Router và JavaScript. Nội dung, hộp quà và ảnh là minh họa; trang chưa có chức năng đặt hàng hay liên hệ.

## Chạy dự án

Yêu cầu Node.js 20.9 trở lên.

```bash
npm install
npm run dev
```

Mở `http://localhost:3000`.

## Các trang

- `/`: Giới thiệu Xuân Xuân và ba bộ quà mẫu.
- `/bo-qua`: Khám phá các bộ quà; `/bo-qua/an-xuan`, `/bo-qua/loc-xuan`, `/bo-qua/sum-vay` là trang chi tiết.
- `/cau-chuyen`: Câu chuyện về giấy gói, tấm thiệp và cuộc gặp đầu năm.
- `/goc-tet`: Những gợi ý nhỏ cho một ngày Tết chậm.
- `/thiep-xuan`: Viết thiệp, xem trước và sao chép lời chúc trên thiết bị, không gửi dữ liệu lên máy chủ.

## Quản trị nội dung

Trong `.env`, đặt `ADMIN_USERNAME` (tên đăng nhập) và `ADMIN_PASSWORD` (mật khẩu mạnh), rồi chạy lại `npm run dev`. Xem tên biến trong `.env.example`. Mở `http://localhost:3000/admin` để đăng nhập và sửa tên, dòng giới thiệu, mô tả, thành phần của ba bộ quà. Trang chủ, danh sách và chi tiết bộ quà cập nhật sau khi lưu. Không đặt các giá trị này vào biến môi trường `NEXT_PUBLIC_*`.

Nội dung sửa được lưu tại `data/collections.json` trên máy chủ; nếu chưa có file thì dùng dữ liệu mẫu trong `lib/collections.js`. Cách lưu này dành cho một máy chủ có ổ đĩa ghi được. Nếu triển khai serverless hoặc nhiều máy chủ, cần chuyển nơi lưu sang cơ sở dữ liệu dùng chung.

Các công cụ Vibe MCP đang có trong Codex được ghi tại [docs/VIBE_MCP.md](docs/VIBE_MCP.md).

## Kiểm tra và build

```bash
npm test
npm run format:check
npm run build
npm run start
```

## Cấu trúc

```text
app/
  layout.js       Metadata và layout gốc
  page.js         Các phần của landing page
  _components/    Điều hướng chung và trang viết thiệp
  bo-qua/         Danh sách và chi tiết bộ quà
  cau-chuyen/     Câu chuyện Xuân Xuân
  goc-tet/        Gợi ý Tết
  thiep-xuan/     Thiệp chúc xuân tương tác
  admin/          Đăng nhập và sửa nội dung bộ quà
  globals.css     Hệ màu, font, responsive và motion
  site-pages.css  Bố cục các trang mới
lib/
  collections.js  Nội dung ba bộ quà mẫu
  collections-store.js  Đọc/ghi nội dung quản trị
  admin-auth.js   Phiên đăng nhập quản trị
  collections.test.js
public/
  fonts/          Font tự host
  images/         Ảnh minh họa WebP và sidecar provenance
PRODUCT.md        Thông tin sản phẩm đã xác nhận
DESIGN.md         Quy tắc giao diện
```

Ảnh trong `public/images/` được tạo cho bản demo bằng OpenAI image generation. Prompt gốc nằm trong `.impeccable/prompts/` và các file `.webp.json`. Font Spectral và Be Vietnam Pro lấy từ Google Fonts và được tự host.

## Git hook

Nếu khởi tạo Git cho dự án, kích hoạt hook kiểm tra test trước commit:

```bash
git init
git config core.hooksPath .githooks
```

Commit message nên dùng tiếng Anh với tiền tố `feat:`, `fix:` hoặc `docs:`.
