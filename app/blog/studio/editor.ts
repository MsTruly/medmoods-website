import "server-only";
import { cookies } from "next/headers";
import { blogDatabase } from "@/lib/blog-db";

export const cookieName = "medmoods_insights_editor";

export async function editorDatabase() {
  const token = (await cookies()).get(cookieName)?.value;
  const database = token ? blogDatabase(token) : null;
  if (!database || !token) return null;
  const { data: { user } } = await database.auth.getUser(token);
  if (!user) return null;
  const { data, error } = await database.from("insight_editors").select("user_id").eq("user_id", user.id).maybeSingle();
  return !error && data ? database : null;
}
