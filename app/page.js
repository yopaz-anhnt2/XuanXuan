import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { getCollections } from "@/lib/collections-store";
import {
  ArrowIcon,
  FlowerMark,
  SiteFooter,
  SiteHeader,
} from "@/app/_components/site-chrome";

function RibbonIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" fill="none">
      <path
        d="M16 17c-5-8-11-8-11-3 0 4 6 5 11 3Zm0 0c5-8 11-8 11-3 0 4-6 5-11 3ZM16 18l-5 9m5-9 5 9"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function NoteIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" fill="none">
      <rect
        x="7"
        y="5"
        width="18"
        height="22"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M11 12h10M11 17h10M11 22h6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Hero() {
  return (
    <section className="hero" id="dau-trang" aria-labelledby="hero-title">
      <div className="hero-visual">
        <Image
          src="/images/hero-wrap.webp"
          alt="Lớp giấy gói hoa đào mở ra, để lộ hộp quà Tết xanh rêu bên bàn trà"
          fill
          priority
          sizes="100vw"
          className="hero-image"
        />
      </div>
      <div className="hero-scrim" aria-hidden="true" />
      <SiteHeader />
      <div className="hero-body container">
        <div className="hero-copy">
          <h1 id="hero-title">
            Tết có quà, <em>nhà có chuyện.</em>
          </h1>
          <span className="little-rule" aria-hidden="true" />
          <p>
            Có trà, có mứt, có tấm thiệp viết tay. Ba hộp quà mẫu cho buổi gặp
            đầu năm.
          </p>
          <Link className="primary-button" href="/bo-qua">
            Xem ba bộ quà <ArrowIcon />
          </Link>
        </div>
      </div>
      <span className="hero-corner-note">Hình ảnh minh họa</span>
    </section>
  );
}

function CollectionCard({ collection, index }) {
  return (
    <article className={`collection-card collection-card-${index + 1}`}>
      <div className="collection-photo">
        <Image
          src={collection.image}
          alt={collection.imageAlt}
          fill
          loading="lazy"
          sizes={
            index === 0
              ? "(max-width: 800px) 100vw, 56vw"
              : "(max-width: 800px) 100vw, 32vw"
          }
        />
      </div>
      <div className="collection-information">
        <div className="collection-topline">{collection.subtitle}</div>
        <h3>{collection.name}</h3>
        <p>{collection.description}</p>
        <details className="collection-details">
          <summary>
            Trong hộp có gì? <ArrowIcon diagonal />
          </summary>
          <p>Thành phần gợi ý:</p>
          <ul>
            {collection.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </details>
        <Link
          className="collection-page-link"
          href={`/bo-qua/${collection.id}`}
        >
          Khám phá bộ quà <ArrowIcon diagonal />
        </Link>
      </div>
    </article>
  );
}

function Collection({ collections }) {
  return (
    <section
      className="collection-section"
      id="bo-qua"
      aria-labelledby="collection-title"
    >
      <div className="container collection-intro">
        <h2 id="collection-title">
          Ba hộp quà, <em>ba lời chúc.</em>
        </h2>
        <p>
          Chọn một cách gói quà cho người bạn sắp gặp trong những ngày đầu năm.
        </p>
      </div>
      <div className="container collection-grid">
        {collections.map((collection, index) => (
          <CollectionCard
            key={collection.id}
            collection={collection}
            index={index}
          />
        ))}
      </div>
      <p className="container demo-caption">
        Hình ảnh và thành phần hộp quà chỉ dùng để minh họa ý tưởng giao diện.
      </p>
    </section>
  );
}

function Story() {
  return (
    <section
      className="story-section"
      id="cau-chuyen"
      aria-labelledby="story-title"
    >
      <div className="container story-layout">
        <div className="story-visual">
          <Image
            src="/images/an-xuan.webp"
            alt="Hộp quà giấy hoa bên tách trà ngày Tết"
            fill
            loading="lazy"
            sizes="(max-width: 800px) 100vw, 48vw"
          />
          <span className="story-seal">Mở quà, rót trà.</span>
        </div>
        <div className="story-copy">
          <h2 id="story-title">
            Đặt quà xuống, <em>cùng rót trà.</em>
          </h2>
          <p>
            Sáng mùng Một, trên bàn có ấm trà, đĩa mứt và tấm thiệp. Đặt hộp quà
            xuống rồi ngồi thêm một lát với nhau.
          </p>
          <Link className="text-link" href="/cau-chuyen">
            Đọc câu chuyện Xuân Xuân <ArrowIcon diagonal />
          </Link>
        </div>
      </div>
    </section>
  );
}

function WrappingIdeas() {
  return (
    <section
      className="wrapping-section"
      id="goi-qua"
      aria-labelledby="wrapping-title"
    >
      <div className="container wrapping-layout">
        <div className="wrapping-heading">
          <h2 id="wrapping-title">
            Giấy hoa, dây son, <em>thêm tấm thiệp.</em>
          </h2>
          <p>
            Tờ giấy in hoa đào, sợi dây đỏ và một tấm thiệp để ghi lời chúc của
            bạn.
          </p>
        </div>
        <div className="wrapping-items">
          <div className="wrapping-item">
            <span className="wrapping-symbol flower-symbol" aria-hidden="true">
              <FlowerMark />
            </span>
            <div>
              <h3>Giấy in hoa đào</h3>
              <p>Đỏ đào trên nền xanh lá, nhìn là biết Tết đã về.</p>
            </div>
          </div>
          <div className="wrapping-item">
            <span className="wrapping-symbol ribbon-symbol" aria-hidden="true">
              <RibbonIcon />
            </span>
            <div>
              <h3>Dây buộc màu son</h3>
              <p>Một nút thắt nhỏ để người nhận chậm tay thêm vài giây.</p>
            </div>
          </div>
          <div className="wrapping-item">
            <span className="wrapping-symbol note-symbol" aria-hidden="true">
              <NoteIcon />
            </span>
            <div>
              <h3>Thiệp viết tay</h3>
              <p>Để câu “năm mới vui nhé” mang đúng nét chữ của bạn.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="closing-section" aria-labelledby="closing-title">
      <div className="container closing-content">
        <h2 id="closing-title">
          Về nhà, <em>mình mở quà nhé.</em>
        </h2>
        <p>Xem lại ba mẫu quà Tết của Xuân Xuân.</p>
        <Link className="primary-button" href="/thiep-xuan">
          Viết một lời chúc <ArrowIcon />
        </Link>
      </div>
    </section>
  );
}

export default async function HomePage() {
  await connection();
  const collections = await getCollections();
  return (
    <>
      <a className="skip-link" href="#bo-qua">
        Bỏ qua phần giới thiệu
      </a>
      <main>
        <Hero />
        <Collection collections={collections} />
        <Story />
        <WrappingIdeas />
        <Closing />
      </main>
      <SiteFooter />
    </>
  );
}
