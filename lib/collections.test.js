import test from "node:test";
import assert from "node:assert/strict";
import { collections, getCollectionById } from "./collections.js";

test("mỗi bộ quà mẫu có id riêng và nội dung truy cập được", () => {
  const ids = collections.map(({ id }) => id);
  assert.equal(new Set(ids).size, ids.length);

  for (const collection of collections) {
    assert.equal(getCollectionById(collection.id), collection);
    assert.ok(collection.details.length > 0);
    assert.ok(collection.imageAlt.length > 0);
  }

  assert.equal(getCollectionById("khong-ton-tai"), undefined);
});
