import Image from "next/image";
import Link from "next/link";
import {
  ArrowIcon,
  FlowerMark,
  SubpageShell,
} from "@/app/_components/site-chrome";

export const metadata = {
  title: "Câu chuyện | Xuân Xuân",
  description:
    "Từ giấy hoa, dây buộc đến tấm thiệp viết tay: câu chuyện phía sau ý tưởng quà Tết Xuân Xuân.",
};

const chapters = [
  {
    title: "Gói lại một khoảng chờ",
    text: "Tờ giấy hoa đào phủ lên hộp quà. Dây son giữ nếp gấp ở đúng chỗ, để người nhận chậm tay một nhịp trước khi mở.",
  },
  {
    title: "Để lời chúc có nét chữ",
    text: "Thiệp không cần dài. Một cái tên, một điều mong cho năm mới, và chữ viết của chính người trao đã đủ làm món quà khác đi.",
  },
  {
    title: "Ngồi thêm một tách trà",
    text: "Hộp quà được mở, nhưng cuộc gặp chưa cần kết thúc. Có trà, có mứt và một chỗ trống để câu chuyện tiếp tục.",
  },
];

export default function StoryPage() {
  return (
    <SubpageShell active="/cau-chuyen">
      <section className="story-page-hero">
        <div className="container story-page-hero-inner">
          <div className="story-page-flower" aria-hidden="true">
            <FlowerMark />
          </div>
          <h1>
            Có những món quà <em>mở ra một cuộc trò chuyện.</em>
          </h1>
          <p>
            Xuân Xuân là một ý tưởng quà Tết mẫu, bắt đầu từ khoảnh khắc đặt hộp
            quà xuống bàn và ngồi lại với nhau.
          </p>
        </div>
      </section>

      <section className="story-page-feature">
        <div className="container story-page-feature-inner">
          <div className="story-page-photo">
            <Image
              src="/images/an-xuan.webp"
              alt="Hộp quà minh họa bên tách trà trong không gian Tết"
              fill
              priority
              sizes="(max-width: 800px) 100vw, 55vw"
            />
          </div>
          <div className="story-page-feature-copy">
            <h2>Tết bắt đầu khi mọi người cùng ngồi xuống.</h2>
            <p>
              Mỗi hộp quà gợi một hoàn cảnh khác nhau: sáng mùng Một, một lời
              chúc đầu năm, hay chiều người thân trở về. Điểm chung là tấm thiệp
              có thể viết bằng nét chữ của bạn.
            </p>
            <Link className="text-link" href="/bo-qua">
              Xem ba câu chuyện bộ quà <ArrowIcon diagonal />
            </Link>
          </div>
        </div>
      </section>

      <section className="story-chapters">
        <div className="container">
          <h2>Từ lúc gói đến lúc mở.</h2>
          <div className="story-chapter-list">
            {chapters.map((chapter, index) => (
              <article className="story-chapter" key={chapter.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{chapter.title}</h3>
                <p>{chapter.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="story-page-close">
        <div className="container story-page-close-inner">
          <div className="story-page-close-photo">
            <Image
              src="/images/loc-xuan.webp"
              alt="Hộp quà Xuân Xuân minh họa cùng hoa đào"
              fill
              loading="lazy"
              sizes="(max-width: 800px) 100vw, 42vw"
            />
          </div>
          <div>
            <h2>Lời chúc đẹp nhất là lời của bạn.</h2>
            <p>Thử viết một tấm thiệp cho người bạn đang nghĩ đến.</p>
            <Link className="primary-button" href="/thiep-xuan">
              Viết thiệp Xuân <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
    </SubpageShell>
  );
}
