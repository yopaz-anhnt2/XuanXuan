"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  clearAdminSession,
  createAdminSession,
  hasAdminSession,
  verifyCredentials,
} from "@/lib/admin-auth";
import {
  updateCollection,
  validateCollectionEdit,
} from "@/lib/collections-store";

export async function login(formData) {
  if (!verifyCredentials(formData.get("username"), formData.get("password"))) {
    redirect("/admin?error=login");
  }
  await createAdminSession();
  redirect("/admin");
}

export async function logout() {
  await clearAdminSession();
  redirect("/admin");
}

export async function saveCollection(formData) {
  if (!(await hasAdminSession())) redirect("/admin?error=session");

  const changes = validateCollectionEdit({
    name: formData.get("name"),
    subtitle: formData.get("subtitle"),
    description: formData.get("description"),
    details: formData.get("details"),
  });
  const id = formData.get("id");
  if (!changes || typeof id !== "string") {
    redirect("/admin?error=invalid");
  }

  let updated;
  try {
    updated = await updateCollection(id, changes);
  } catch (error) {
    console.error("[admin] Failed to save collection", error);
    redirect("/admin?error=save");
  }
  if (!updated) redirect("/admin?error=invalid");

  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin?saved=1");
}
