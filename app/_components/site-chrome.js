import Link from "next/link";

export function ArrowIcon({ diagonal = false }) {
  return diagonal ? (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path
        d="M5 19 19 5M7 5h12v12"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path
        d="M4 12h15m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FlowerMark() {
  return (
    <svg
      className="flower-mark"
      aria-hidden="true"
      viewBox="0 0 48 48"
      fill="none"
    >
      <path
        d="M24 21C10 3 3 15 17 24 3 29 11 42 24 27c11 16 23 2 7-3 16-9 5-21-7-3Z"
        fill="currentColor"
      />
      <circle cx="24" cy="24" r="3" fill="#f2ce85" />
    </svg>
  );
}

const navigation = [
  { href: "/bo-qua", label: "Bộ quà" },
  { href: "/cau-chuyen", label: "Câu chuyện" },
  { href: "/goc-tet", label: "Góc Tết" },
  { href: "/thiep-xuan", label: "Thiệp Xuân" },
];

export function SiteHeader({ active }) {
  return (
    <header className="site-header container">
      <Link className="brand" href="/" aria-label="Xuân Xuân, về trang chủ">
        <span>Xuân Xuân</span>
        <FlowerMark />
      </Link>
      <nav className="desktop-nav" aria-label="Điều hướng chính">
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active === item.href ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <Link className="header-cta" href="/bo-qua">
        Xem bộ quà <ArrowIcon diagonal />
      </Link>
      <details className="mobile-menu">
        <summary aria-label="Mở điều hướng">
          <span>Menu</span>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
            <path
              d="M4 7h16M4 12h16M4 17h16"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </summary>
        <nav aria-label="Điều hướng di động">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </details>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer-inner">
        <Link className="brand" href="/">
          Xuân Xuân <FlowerMark />
        </Link>
        <p>Website mẫu · Hình ảnh và nội dung bộ quà minh họa</p>
        <nav className="footer-nav" aria-label="Điều hướng chân trang">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}

export function SubpageShell({ active, children }) {
  return (
    <>
      <a className="skip-link" href="#noi-dung">
        Bỏ qua điều hướng
      </a>
      <div className="subpage-header">
        <SiteHeader active={active} />
      </div>
      <main id="noi-dung">{children}</main>
      <SiteFooter />
    </>
  );
}
