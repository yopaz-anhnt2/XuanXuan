import Link from "next/link";
import CardComposer from "@/app/_components/card-composer";
import { ArrowIcon, SubpageShell } from "@/app/_components/site-chrome";

export const metadata = {
  title: "Thiệp Xuân | Xuân Xuân",
  description:
    "Tự viết một tấm thiệp chúc xuân, xem trước và sao chép lời chúc để gửi cho người thân.",
};

export default function GreetingCardPage() {
  return (
    <SubpageShell active="/thiep-xuan">
      <section className="card-page-hero">
        <div className="container">
          <h1>
            Tấm thiệp này <em>đợi lời của bạn.</em>
          </h1>
          <p>
            Một cái tên, vài dòng ngắn, một lời chúc đầu năm. Viết rồi gửi cho
            người bạn đang nghĩ đến.
          </p>
          <a className="text-link" href="#viet-thiep">
            Bắt đầu viết thiệp <ArrowIcon diagonal />
          </a>
        </div>
      </section>

      <section className="card-page-workspace" id="viet-thiep">
        <CardComposer />
      </section>

      <section className="card-page-outro">
        <div className="container">
          <p>Muốn chọn thêm một hộp quà để đặt cạnh tấm thiệp?</p>
          <Link className="text-link" href="/bo-qua">
            Khám phá bộ quà <ArrowIcon diagonal />
          </Link>
        </div>
      </section>
    </SubpageShell>
  );
}
