import Image from "next/image";
import Link from "next/link";
import { ArrowIcon, SubpageShell } from "@/app/_components/site-chrome";

export const metadata = {
  title: "Góc Tết | Xuân Xuân",
  description:
    "Những gợi ý nhỏ để chậm lại bên bàn trà, tấm thiệp và cuộc gặp đầu năm.",
};

const moments = [
  {
    time: "Buổi sáng",
    title: "Để ấm trà chờ mọi người",
    text: "Đặt tách trà và một đĩa mứt nhỏ lên bàn trước khi khách đến. Hộp quà có thể nằm cạnh đó, chờ lúc câu chuyện bắt đầu.",
    image: "/images/an-xuan.webp",
    alt: "Trà và hộp quà An Xuân minh họa",
  },
  {
    time: "Giữa ngày",
    title: "Viết một câu chỉ người ấy hiểu",
    text: "Không cần tìm lời thật hoa mỹ. Hãy nhắc lại một điều vui trong năm cũ, rồi chúc người nhận một điều giản dị cho năm mới.",
    image: "/images/loc-xuan.webp",
    alt: "Hộp quà Xuân Xuân minh họa cùng tấm thiệp",
  },
  {
    time: "Buổi chiều",
    title: "Giữ thêm một chỗ trên bàn",
    text: "Người về muộn vẫn có phần trà của mình. Mở hộp quà cùng nhau, rồi để buổi chiều trôi chậm thêm một lát.",
    image: "/images/sum-vay.webp",
    alt: "Hộp quà Sum Vầy minh họa trên bàn trà",
  },
];

export default function TetCornerPage() {
  return (
    <SubpageShell active="/goc-tet">
      <section className="tet-hero">
        <div className="container tet-hero-inner">
          <h1>
            Một ngày Tết <em>đủ chậm để nhớ.</em>
          </h1>
          <p>
            Góc nhỏ của Xuân Xuân dành cho những cách trao quà, viết thiệp và
            ngồi lại. Đây là các gợi ý cho câu chuyện Tết của riêng bạn.
          </p>
          <a className="text-link" href="#mot-ngay-tet">
            Đi qua một ngày Tết <ArrowIcon diagonal />
          </a>
        </div>
      </section>

      <section className="tet-moments" id="mot-ngay-tet">
        {moments.map((moment) => (
          <article className="tet-moment" key={moment.time}>
            <div className="container tet-moment-inner">
              <div className="tet-moment-image">
                <Image
                  src={moment.image}
                  alt={moment.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 800px) 100vw, 48vw"
                />
              </div>
              <div className="tet-moment-copy">
                <p>{moment.time}</p>
                <h2>{moment.title}</h2>
                <span className="little-rule" aria-hidden="true" />
                <p>{moment.text}</p>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="tet-close">
        <div className="container tet-close-inner">
          <h2>Còn thiếu một câu chúc của bạn.</h2>
          <p>Chọn lời gợi ý rồi viết lại theo cách bạn muốn.</p>
          <Link className="primary-button" href="/thiep-xuan">
            Tạo thiệp Xuân <ArrowIcon />
          </Link>
        </div>
      </section>
    </SubpageShell>
  );
}
