import Image from "next/image";
import Link from "next/link";
import { hasAdminSession, isAdminConfigured } from "@/lib/admin-auth";
import { getCollections } from "@/lib/collections-store";
import { login, logout, saveCollection } from "./actions";
import styles from "./page.module.css";

export const metadata = {
  title: "Quản trị | Xuân Xuân",
  robots: { index: false, follow: false },
};

const errors = {
  login: "Tên đăng nhập hoặc mật khẩu chưa đúng.",
  session: "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.",
  invalid: "Nội dung chưa hợp lệ. Hãy kiểm tra các trường và thử lại.",
  save: "Không lưu được dữ liệu. Kiểm tra quyền ghi thư mục data/ rồi thử lại.",
};

export default async function AdminPage({ searchParams }) {
  const query = await searchParams;
  const error = typeof query.error === "string" ? errors[query.error] : null;
  const configured = isAdminConfigured();
  const authenticated = configured && (await hasAdminSession());
  const collections = authenticated ? await getCollections() : [];

  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>Xuân Xuân · Quản trị</p>
            <h1>Nội dung bộ quà</h1>
            <p className={styles.intro}>
              Chỉnh sửa thông tin hiển thị trên trang chủ. Ảnh minh họa được giữ
              cố định.
            </p>
          </div>
          <div className={styles.headerActions}>
            <Link href="/">Xem trang chủ ↗</Link>
            {authenticated && (
              <form action={logout}>
                <button className={styles.linkButton} type="submit">
                  Đăng xuất
                </button>
              </form>
            )}
          </div>
        </header>

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}
        {query.saved === "1" && authenticated && (
          <p className={styles.success} role="status">
            Đã lưu. Trang chủ đã được cập nhật.
          </p>
        )}

        {!configured ? (
          <section className={styles.notice}>
            <h2>Thiết lập quản trị</h2>
            <p>
              Đặt giá trị cho <code>ADMIN_USERNAME</code> và{" "}
              <code>ADMIN_PASSWORD</code> trong <code>.env</code>, rồi khởi động
              lại máy chủ.
            </p>
          </section>
        ) : !authenticated ? (
          <form action={login} className={styles.loginForm}>
            <h2>Đăng nhập</h2>
            <p>Nhập tài khoản quản trị để sửa nội dung.</p>
            <label htmlFor="username">Tên đăng nhập</label>
            <input
              id="username"
              name="username"
              type="text"
              required
              autoComplete="username"
            />
            <label htmlFor="password">Mật khẩu</label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
            />
            <button type="submit" className={styles.primaryButton}>
              Đăng nhập
            </button>
          </form>
        ) : (
          <div className={styles.grid}>
            {collections.map((collection) => (
              <form
                action={saveCollection}
                className={styles.card}
                key={collection.id}
              >
                <div className={styles.cardHeader}>
                  <Image
                    src={collection.image}
                    alt=""
                    width={96}
                    height={96}
                    className={styles.thumbnail}
                  />
                  <div>
                    <p className={styles.cardLabel}>Bộ quà</p>
                    <h2>{collection.name}</h2>
                  </div>
                </div>
                <input type="hidden" name="id" value={collection.id} />
                <label htmlFor={`${collection.id}-name`}>Tên bộ quà</label>
                <input
                  id={`${collection.id}-name`}
                  name="name"
                  defaultValue={collection.name}
                  maxLength={80}
                  required
                />
                <label htmlFor={`${collection.id}-subtitle`}>
                  Dòng giới thiệu
                </label>
                <input
                  id={`${collection.id}-subtitle`}
                  name="subtitle"
                  defaultValue={collection.subtitle}
                  maxLength={100}
                  required
                />
                <label htmlFor={`${collection.id}-description`}>Mô tả</label>
                <textarea
                  id={`${collection.id}-description`}
                  name="description"
                  defaultValue={collection.description}
                  maxLength={500}
                  rows={3}
                  required
                />
                <label htmlFor={`${collection.id}-details`}>
                  Thành phần gợi ý <span>(mỗi dòng một mục)</span>
                </label>
                <textarea
                  id={`${collection.id}-details`}
                  name="details"
                  defaultValue={collection.details.join("\n")}
                  rows={4}
                  required
                />
                <button type="submit" className={styles.primaryButton}>
                  Lưu bộ quà
                </button>
              </form>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
