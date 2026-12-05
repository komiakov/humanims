import { connection } from "next/server";
import { getDb } from "@/server/db";

export async function GET() {
  await connection();

  try {
    await getDb().$queryRaw`SELECT 1`;
    return Response.json({ status: "ok" });
  } catch {
    return Response.json({ status: "unavailable" }, { status: 503 });
  }
}
