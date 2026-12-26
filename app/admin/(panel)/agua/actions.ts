"use server";

import { refresh } from "next/cache";
import { adminFetch } from "@/lib/api";

export type AguaResult = { error?: string; ok?: boolean };

// Admin authorization and validation happen in the Go API with the caller's own token.
async function send(path: string, method: "PATCH" | "DELETE" | "POST", body?: unknown): Promise<AguaResult> {
  try {
    const response = await adminFetch(`/api/admin/agua/${path}`, {
      method,
      headers: { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    if (!response.ok) {
      const data = await response.json().catch(() => null) as { error?: string } | null;
      return { error: data?.error || "No pudimos guardar el cambio." };
    }
  } catch {
    return { error: "No pudimos conectar con el servidor. Intentá nuevamente." };
  }
  refresh();
  return { ok: true };
}

export async function moderateWater(id: string, action: string, note: string) {
  const path = `reports/${encodeURIComponent(id)}`;
  return action === "delete" ? send(path, "DELETE") : send(path, "PATCH", { action, note });
}

export async function saveWaterSetting(key: string, value: number) {
  return send("config", "PATCH", { key, value });
}

export async function runWaterSource(id: string) {
  return send(`sources/${encodeURIComponent(id)}/run`, "POST");
}

export async function updateWaterAlert(id: string, action: string, note: string) {
  return send(`alerts/${encodeURIComponent(id)}`, "PATCH", { action, note });
}

export async function updateWell(id: string, action: string, note: string) {
  return send(`wells/${encodeURIComponent(id)}`, "PATCH", { action, note });
}
