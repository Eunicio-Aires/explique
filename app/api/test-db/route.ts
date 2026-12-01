import { connectDB } from "@/lib/db";

export async function GET() {
  const m = await connectDB();
  return Response.json({ ok: true, base: m.connection.name });
}

