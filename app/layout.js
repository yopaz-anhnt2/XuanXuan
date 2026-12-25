import "./globals.css";
import "./site-pages.css";

export const metadata = {
  title: "Xuân Xuân — Tết có quà, nhà có chuyện",
  description:
    "Ba hộp quà Tết mẫu của Xuân Xuân với giấy hoa, dây son và tấm thiệp viết tay.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
