import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { collections as defaults } from "./collections.js";

const dataDirectory = path.join(process.cwd(), "data");
const dataFile = path.join(dataDirectory, "collections.json");
const legacyCollectionName = "Lộc Xuân";
const legacyImageAlt = "Hộp quà Lộc Xuân minh họa với hoa đào và bánh Tết";

function textField(value, maxLength) {
  if (typeof value !== "string") return null;
  const normalized = value.trim();
  return normalized.length > 0 && normalized.length <= maxLength
    ? normalized
    : null;
}

export function validateCollectionEdit(input) {
  const name = textField(input.name, 80);
  const subtitle = textField(input.subtitle, 100);
  const description = textField(input.description, 500);
  const details =
    typeof input.details === "string"
      ? input.details
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean)
      : [];
  if (
    !name ||
    !subtitle ||
    !description ||
    details.length < 1 ||
    details.length > 12 ||
    details.some((item) => item.length > 100)
  ) {
    return null;
  }
  return { name, subtitle, description, details };
}

function validStoredCollections(value) {
  return (
    Array.isArray(value) &&
    value.length === defaults.length &&
    value.every(
      (item, index) =>
        item &&
        item.id === defaults[index].id &&
        item.image === defaults[index].image &&
        (item.imageAlt === defaults[index].imageAlt ||
          (item.id === "loc-xuan" && item.imageAlt === legacyImageAlt)) &&
        Array.isArray(item.details) &&
        item.details.every((detail) => typeof detail === "string") &&
        validateCollectionEdit({ ...item, details: item.details.join("\n") }),
    )
  );
}

export async function getCollections() {
  try {
    const stored = JSON.parse(await readFile(dataFile, "utf8"));
    if (!validStoredCollections(stored))
      throw new Error("Invalid collections data");
    return stored.map((item, index) =>
      item.id === "loc-xuan"
        ? {
            ...item,
            name:
              item.name === legacyCollectionName
                ? defaults[index].name
                : item.name,
            imageAlt: defaults[index].imageAlt,
          }
        : item,
    );
  } catch (error) {
    if (error?.code === "ENOENT") return defaults;
    throw error;
  }
}

export async function updateCollection(id, changes) {
  const current = await getCollections();
  const index = current.findIndex((item) => item.id === id);
  if (index === -1) return false;

  const updated = current.map((item, position) =>
    position === index ? { ...item, ...changes } : item,
  );
  if (!validStoredCollections(updated))
    throw new Error("Invalid collections data");
  await mkdir(dataDirectory, { recursive: true });
  const temporaryFile = path.join(dataDirectory, `.${randomUUID()}.tmp`);
  await writeFile(temporaryFile, `${JSON.stringify(updated, null, 2)}\n`, {
    mode: 0o600,
  });
  await rename(temporaryFile, dataFile);
  return true;
}
