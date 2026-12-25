import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { ArrowIcon, SubpageShell } from "@/app/_components/site-chrome";
import { getCollections } from "@/lib/collections-store";

export const metadata = {
  title: "Bộ quà Tết | Xuân Xuân",
  description: "Khám phá ba ý tưởng hộp quà Tết An Xuân, Xuân Xuân và Sum Vầy.",
};

export default async function GiftsPage() {
  await connection();
  const collections = await getCollections();

  return (
    <SubpageShell active="/bo-qua">
      <section className="catalog-hero">
        <div className="container catalog-hero-content">
          <h1>
            Một mùa Tết, <em>ba cách trao.</em>
          </h1>
          <p>
            Một hộp quà cho sáng đầu năm, một hộp cho lời chúc, một hộp cho ngày
            trở về. Chọn câu chuyện bạn muốn mang theo.
          </p>
          <a className="primary-button" href="#chon-bo-qua">
            Khám phá từng hộp <ArrowIcon />
          </a>
        </div>
        <div className="catalog-hero-photo">
          <Image
            src="/images/hero-wrap.webp"
            alt="Giấy gói hoa đào mở ra bên hộp quà Tết minh họa"
            fill
            priority
            sizes="100vw"
          />
          <span>Hình ảnh minh họa</span>
        </div>
      </section>

      <section className="catalog-list" id="chon-bo-qua">
        <div className="container catalog-list-intro">
          <h2>Chọn theo khoảnh khắc gặp nhau.</h2>
          <p>Thành phần trong mỗi hộp là gợi ý cho bản mẫu Xuân Xuân.</p>
        </div>
        {collections.map((collection, index) => (
          <article
            className={`catalog-row catalog-row-${index + 1}`}
            key={collection.id}
          >
            <div className="container catalog-row-inner">
              <div className="catalog-row-photo">
                <Image
                  src={collection.image}
                  alt={collection.imageAlt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 800px) 100vw, 52vw"
                />
              </div>
              <div className="catalog-row-copy">
                <p className="catalog-row-subtitle">{collection.subtitle}</p>
                <h3>{collection.name}</h3>
                <p>{collection.description}</p>
                <ul aria-label={`Thành phần gợi ý của ${collection.name}`}>
                  {collection.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
                <Link
                  className="catalog-row-link"
                  href={`/bo-qua/${collection.id}`}
                >
                  Mở câu chuyện bộ quà <ArrowIcon diagonal />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="catalog-outro">
        <div className="container catalog-outro-inner">
          <h2>Thêm một tấm thiệp, hộp quà sẽ có lời của bạn.</h2>
          <Link className="primary-button" href="/thiep-xuan">
            Viết thiệp chúc xuân <ArrowIcon />
          </Link>
        </div>
      </section>
    </SubpageShell>
  );
}
