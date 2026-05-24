"use server";

import { revalidatePath } from "next/cache";

import type { AlertStatus } from "@/types";
import { api } from "@/lib/api";

export async function updateAlertStatus(formData: FormData) {
  const id = Number(formData.get("id"));
  const status = String(formData.get("status")) as AlertStatus;
  await api.updateAlert(id, status);
  revalidatePath("/alerts");
}
