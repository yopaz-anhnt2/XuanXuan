import test from "node:test";
import assert from "node:assert/strict";
import { validateCollectionEdit } from "./collections-store.js";

const valid = {
  name: "An Xuân",
  subtitle: "Sáng mùng Một",
  description: "Hộp quà ngày Tết",
  details: "Trà sen\nMứt gừng",
};

test("chuẩn hóa nội dung bộ quà hợp lệ", () => {
  assert.deepEqual(
    validateCollectionEdit({ ...valid, details: " Trà sen \n\n Mứt gừng " }),
    {
      ...valid,
      details: ["Trà sen", "Mứt gừng"],
    },
  );
});

test("từ chối trường thiếu, quá dài hoặc quá nhiều thành phần", () => {
  assert.equal(validateCollectionEdit({ ...valid, name: " " }), null);
  assert.equal(
    validateCollectionEdit({ ...valid, description: "x".repeat(501) }),
    null,
  );
  assert.equal(
    validateCollectionEdit({ ...valid, details: "x\n".repeat(13) }),
    null,
  );
});
