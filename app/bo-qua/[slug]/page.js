import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowIcon, SubpageShell } from "@/app/_components/site-chrome";
import { collections as defaultCollections } from "@/lib/collections";
import { getCollections } from "@/lib/collections-store";

const giftNotes = {
  "an-xuan": {
    moment: "Một buổi sáng thật chậm",
    story:
      "Tưởng tượng sáng đầu năm: mở nắp hộp, pha trà sen, đặt vài lát mứt gừng lên đĩa. Khi mọi người vừa ngồi xuống, câu chuyện cũng bắt đầu.",
    gesture: "Đặt hộp quà bên ấm trà và viết một câu chúc ngắn lên thiệp.",
    next: "loc-xuan",
  },
  "loc-xuan": {
    moment: "Một lời chúc có nét chữ riêng",
    story:
      "Một tấm thiệp nhỏ làm chỗ cho điều khó nói qua tin nhắn. Cùng trà hoa và bánh hạt, hộp quà mở ra như một lời mời ngồi lại đầu năm.",
    gesture:
      "Viết tên người nhận trước, rồi để phần còn lại tự nhiên theo nét bút.",
    next: "sum-vay",
  },
  "sum-vay": {
    moment: "Có thêm một chỗ trên bàn",
    story:
      "Chiều Tết, người về nhà thường mang theo nhiều câu chuyện. Một đĩa kẹo mè, tách trà lài và hộp quà đặt giữa bàn đủ để cuộc gặp kéo dài thêm một chút.",
    gesture: "Mở hộp cùng nhau thay vì trao vội ở cửa.",
    next: "an-xuan",
  },
};

export function generateStaticParams() {
  return defaultCollections.map((collection) => ({ slug: collection.id }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  await connection();
  const collections = await getCollections();
  const collection = collections.find((item) => item.id === slug);
  return {
    title: collection
      ? `${collection.name} | Bộ quà Xuân Xuân`
      : "Bộ quà | Xuân Xuân",
    description: collection?.description,
  };
}

export default async function GiftDetailPage({ params }) {
  const { slug } = await params;
  const note = Object.hasOwn(giftNotes, slug) ? giftNotes[slug] : undefined;
  if (!note) notFound();

  await connection();
  const collections = await getCollections();
  const collection = collections.find((item) => item.id === slug);
  const nextCollection = collections.find((item) => item.id === note.next);
  if (!collection || !nextCollection) notFound();

  return (
    <SubpageShell active="/bo-qua">
      <article>
        <header className="gift-detail-hero">
          <Image
            src={collection.image}
            alt={collection.imageAlt}
            fill
            priority
            sizes="100vw"
          />
          <div className="gift-detail-shade" aria-hidden="true" />
          <div className="container gift-detail-heading">
            <Link href="/bo-qua" className="gift-back-link">
              ← Xem tất cả bộ quà
            </Link>
            <p>{collection.subtitle}</p>
            <h1>{collection.name}</h1>
            <span>Hình ảnh minh họa</span>
          </div>
        </header>

        <div className="gift-detail-body">
          <div className="container gift-detail-grid">
            <div className="gift-detail-story">
              <h2>{note.moment}</h2>
              <p>{collection.description}</p>
              <p>{note.story}</p>
            </div>
            <aside
              className="gift-detail-contents"
              aria-label="Gợi ý trong hộp"
            >
              <h2>Trong hộp có gì?</h2>
              <ol>
                {collection.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ol>
              <p>
                Thành phần chỉ là gợi ý cho bản mẫu, chưa phải sản phẩm đang
                bán.
              </p>
            </aside>
          </div>
        </div>

        <section className="gift-detail-gesture">
          <div className="container gift-detail-gesture-inner">
            <div>
              <h2>Trao quà theo cách của bạn.</h2>
              <p>{note.gesture}</p>
            </div>
            <Link className="primary-button" href="/thiep-xuan">
              Viết lời chúc <ArrowIcon />
            </Link>
          </div>
        </section>

        <div className="gift-next container">
          <p>Khám phá thêm một câu chuyện</p>
          <Link href={`/bo-qua/${nextCollection.id}`}>
            {nextCollection.name} <ArrowIcon diagonal />
          </Link>
        </div>
      </article>
    </SubpageShell>
  );
}
