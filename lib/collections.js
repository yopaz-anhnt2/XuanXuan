/**
 * Nội dung minh họa cho bản demo, chưa phải danh mục sản phẩm đang bán.
 * @typedef {{ id: string, name: string, subtitle: string, description: string, details: readonly string[], image: string, imageAlt: string }} Collection
 */

/** @type {readonly Collection[]} */
export const collections = [
  {
    id: "an-xuan",
    name: "An Xuân",
    subtitle: "Sáng mùng Một",
    description:
      "Một ấm trà sen, vài lát mứt gừng. Hộp quà cho lúc cả nhà vừa ngồi xuống.",
    details: ["Trà sen", "Mứt gừng", "Thiệp chúc xuân"],
    image: "/images/an-xuan.webp",
    imageAlt: "Hộp quà An Xuân minh họa cùng trà và mứt Tết",
  },
  {
    id: "loc-xuan",
    name: "Xuân Xuân",
    subtitle: "Lời chúc đầu năm",
    description: "Sắc hoa đào và tấm thiệp nhỏ dành cho câu chúc tự tay viết.",
    details: ["Trà hoa", "Bánh hạt", "Thiệp chúc xuân"],
    image: "/images/loc-xuan.webp",
    imageAlt: "Hộp quà Xuân Xuân minh họa với hoa đào và bánh Tết",
  },
  {
    id: "sum-vay",
    name: "Sum Vầy",
    subtitle: "Chiều trở về",
    description: "Bánh mè, trà lài và khoảng bàn trống chờ thêm một người.",
    details: ["Trà lài", "Kẹo mè", "Thiệp chúc xuân"],
    image: "/images/sum-vay.webp",
    imageAlt: "Hộp quà Sum Vầy minh họa trên bàn trà ngày Tết",
  },
];

/**
 * @param {string} id
 * @returns {Collection | undefined}
 */
export function getCollectionById(id) {
  return collections.find((collection) => collection.id === id);
}
