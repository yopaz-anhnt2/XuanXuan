"use client";

import { useState } from "react";
import { FlowerMark } from "@/app/_components/site-chrome";

const wishes = [
  {
    label: "Bình an",
    text: "Chúc bạn một năm mới bình an, có nhiều buổi chiều thong thả và những cuộc gặp thật vui.",
  },
  {
    label: "Gặp gỡ",
    text: "Mong năm mới đưa chúng mình đến gần nhau hơn, bên những tách trà và câu chuyện chưa kể.",
  },
  {
    label: "Sum vầy",
    text: "Chúc nhà mình luôn có tiếng cười, có người để đợi và có thêm nhiều dịp ngồi lại bên nhau.",
  },
];

export default function CardComposer() {
  const [recipient, setRecipient] = useState("");
  const [sender, setSender] = useState("");
  const [message, setMessage] = useState(wishes[0].text);
  const [selectedWish, setSelectedWish] = useState(wishes[0].label);
  const [copyStatus, setCopyStatus] = useState("");

  const recipientName = recipient.trim() || "người bạn thương";
  const senderName = sender.trim() || "một người gửi lời chúc";

  async function copyGreeting() {
    const greeting = `Gửi ${recipientName},\n\n${message.trim()}\n\nTừ ${senderName}`;
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard unavailable");
      }
      await navigator.clipboard.writeText(greeting);
      setCopyStatus("Đã sao chép lời chúc. Bạn có thể gửi cho người nhận.");
    } catch {
      setCopyStatus(
        "Không thể sao chép tự động. Hãy chọn và sao chép nội dung trên thiệp.",
      );
    }
  }

  return (
    <div className="container card-composer">
      <div className="card-editor">
        <h2>Viết lời chúc của bạn.</h2>
        <p>
          Chọn một câu gợi ý rồi sửa lại theo ý mình. Thiệp chỉ hiện trên thiết
          bị này, không được lưu hay gửi đi.
        </p>

        <div className="card-presets" role="group" aria-label="Lời chúc gợi ý">
          {wishes.map((wish) => (
            <button
              key={wish.label}
              type="button"
              aria-pressed={selectedWish === wish.label}
              onClick={() => {
                setMessage(wish.text);
                setSelectedWish(wish.label);
                setCopyStatus("");
              }}
            >
              {wish.label}
            </button>
          ))}
        </div>

        <label htmlFor="card-recipient">Gửi đến</label>
        <input
          id="card-recipient"
          type="text"
          maxLength={40}
          value={recipient}
          onChange={(event) => {
            setRecipient(event.target.value);
            setCopyStatus("");
          }}
          placeholder="Tên người nhận"
        />

        <label htmlFor="card-message">Lời chúc</label>
        <textarea
          id="card-message"
          rows={5}
          maxLength={180}
          value={message}
          onChange={(event) => {
            setMessage(event.target.value);
            setSelectedWish("");
            setCopyStatus("");
          }}
        />
        <span className="card-count">{message.length}/180 ký tự</span>

        <label htmlFor="card-sender">Người gửi</label>
        <input
          id="card-sender"
          type="text"
          maxLength={40}
          value={sender}
          onChange={(event) => {
            setSender(event.target.value);
            setCopyStatus("");
          }}
          placeholder="Tên của bạn"
        />

        <button
          className="card-copy-button"
          type="button"
          onClick={copyGreeting}
          disabled={!message.trim()}
        >
          Sao chép lời chúc
        </button>
        <p className="card-copy-status" role="status" aria-live="polite">
          {copyStatus}
        </p>
      </div>

      <div className="card-preview-wrap">
        <div
          className="card-preview"
          aria-label="Bản xem trước thiệp chúc xuân"
        >
          <div className="card-preview-top">
            <span>Xuân Xuân</span>
            <FlowerMark />
          </div>
          <div className="card-preview-message">
            <p>Gửi {recipientName},</p>
            <blockquote>
              {message.trim() || "Lời chúc của bạn sẽ xuất hiện ở đây."}
            </blockquote>
            <p className="card-preview-signature">Từ {senderName}</p>
          </div>
          <span className="card-preview-bottom">
            Một lời chúc cho mùa Tết này
          </span>
        </div>
        <p>Thiệp mẫu để bạn sao chép lời chúc và gửi theo cách riêng.</p>
      </div>
    </div>
  );
}
