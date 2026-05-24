"use server";

import { revalidatePath } from "next/cache";

import { api } from "@/lib/api";

export async function createMaintenanceLog(formData: FormData) {
  await api.createMaintenanceLog({
    machine_id: Number(formData.get("machine_id")),
    description: String(formData.get("description") ?? ""),
    performed_by: String(formData.get("performed_by") ?? ""),
    notes: String(formData.get("notes") ?? ""),
  });
  revalidatePath("/maintenance");
}
