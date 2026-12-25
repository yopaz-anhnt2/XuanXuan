---
name: Xuân Xuân
description: Landing page concept quà Tết với lớp giấy gói mở ra.
colors:
  evergreen: "#0c3427"
  evergreen-deep: "#08291f"
  coral: "#f16d50"
  straw-gold: "#f5cf7c"
  marigold: "#f2c24c"
  vermillion: "#ad302d"
  blossom: "#f4b29f"
  teal: "#286569"
  warm-ivory: "#f7eedb"
  cream: "#fbf5e8"
typography:
  display:
    fontFamily: "Spectral, Georgia, serif"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Be Vietnam Pro, sans-serif"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  card: "15px"
  pill: "100px"
components:
  button-primary:
    backgroundColor: "{colors.straw-gold}"
    textColor: "{colors.evergreen-deep}"
    rounded: "{rounded.pill}"
    padding: "15px 25px"
---

# Design System: Xuân Xuân

## Overview

**Ý tưởng chủ đạo: Lớp giấy mở quà.** Nếp giấy gói hoa mở chéo là hình ảnh dẫn dắt trang chủ. Chữ và điều hướng vẫn là thành phần web thật, nằm trên mặt giấy xanh. Các vùng tiếp theo dùng vàng cúc, đỏ son, hồng đào và xanh lam đậm để gợi không khí Tết. Ảnh chỉ mang sản phẩm và chất liệu, không chứa chữ UI.

## Colors

- **Evergreen** `#0c3427` và **evergreen-deep** `#08291f`: mặt giấy ở hero và màu chữ trên nền sáng.
- **Coral** `#f16d50`: tiêu đề hero và nhận diện.
- **Straw gold** `#f5cf7c`: CTA chính và chi tiết dẫn mắt.
- **Marigold** `#f2c24c`: nền bộ quà; **vermillion** `#ad302d`: thẻ quà và vùng câu chuyện.
- **Blossom** `#f4b29f`: nền phần giấy gói; **teal** `#286569`: thẻ quà thứ ba.
- **Warm ivory** `#f7eedb` và **cream** `#fbf5e8`: chữ trên nền đậm và thẻ quà đầu tiên.

## Typography

- **Spectral** cho wordmark, tiêu đề và CTA; tối đa 6rem ở hero, tracking không thấp hơn `-0.04em`.
- **Be Vietnam Pro** cho điều hướng, mô tả và nhãn. Cả hai font được tự host với subset Latin và tiếng Việt trong `public/fonts/`.

## Layout

- Khung nội dung tối đa `1392px`, lề desktop `48px`, lề mobile `18px`.
- Hero desktop là một ảnh nền liền khổ, chữ đặt bên trái. Dưới `800px`, chữ nằm trên mặt giấy xanh và ảnh hộp quà chuyển xuống ngay dưới để tránh che nội dung.
- Bộ quà dùng một thẻ lớn và hai thẻ nhỏ; dưới `800px` xếp dọc.
- Nhịp dọc giữa các vùng nội dung thường từ `70px` đến `128px`.

## Elevation & Depth

Ảnh sản phẩm tạo chiều sâu chính. Ba thẻ bộ quà lần lượt dùng nền ngà, đỏ son và xanh lam; menu mobile dùng một bóng đổ để nổi rõ khi mở.

## Shapes

CTA dạng viên thuốc. Thẻ ảnh bo `15px`. Khung ảnh câu chuyện có đỉnh cong như đường gấp giấy. Không dùng bóng phát sáng hay viền trang trí quanh thẻ.

## Components

- **Primary button:** nền vàng rơm, chữ xanh đậm, mũi tên nét mảnh; hover nhấc nhẹ và mũi tên tiến sang phải.
- **Collection card:** ảnh minh họa, tiêu đề Spectral, mô tả ngắn; `details/summary` mở danh sách thành phần gợi ý bằng bàn phím hoặc chạm.
- **Navigation:** link trên mặt giấy xanh; mobile dùng `details` để mở menu.
- **Flower mark:** SVG nhỏ ở wordmark và biểu tượng giấy in hoa đào.

## Do's and Don'ts

### Do:

- **Do** ghi rõ “landing page mẫu” và “hình ảnh minh họa”.
- **Do** viết câu ngắn, nhắc đến vật cụ thể như trà, mứt, dây buộc và thiệp.
- **Do** để chữ, CTA và điều hướng là HTML thật, có trạng thái focus.
- **Do** giữ sản phẩm là chủ thể ảnh và dùng ảnh đã ghi provenance trong `public/images/`.

### Don't:

- **Don't** thêm giá, khuyến mại, lời chứng thực hoặc cam kết giao hàng chưa được cung cấp.
- **Don't** thay nếp giấy gói bằng một hero chia đôi thông thường.
