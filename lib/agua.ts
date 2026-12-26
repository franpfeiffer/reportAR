import { redirect } from "next/navigation";
import { adminFetch } from "./api";

export * from "./agua-labels";

export async function getAgua<T>(path: string): Promise<T> {
  const response = await adminFetch(`/api/admin/agua/${path}`);
  if (response.status === 401) redirect("/admin/login");
  if (response.status === 403) redirect("/admin/login?error=not-admin");
  if (!response.ok) throw new Error(`GET /api/admin/agua/${path} failed with ${response.status}`);
  return response.json();
}
