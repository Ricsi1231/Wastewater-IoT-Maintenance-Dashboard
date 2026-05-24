"use server";

import { revalidatePath } from "next/cache";

import { API_BASE_URL } from "@/lib/api";

export async function createMachine(formData: FormData) {
  const response = await fetch(`${API_BASE_URL}/api/machines`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: String(formData.get("name") ?? ""),
      type: String(formData.get("type") ?? ""),
      location: String(formData.get("location") ?? ""),
      status: String(formData.get("status") ?? "normal"),
    }),
  });

  if (!response.ok) {
    throw new Error(await response.text());
  }

  revalidatePath("/machines");
  revalidatePath("/");
}
