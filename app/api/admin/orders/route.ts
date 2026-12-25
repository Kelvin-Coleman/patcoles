import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth/server";
import { sql } from "@/lib/db";

const statuses = new Set(["pending","confirmed","preparing","ready","completed","cancelled"]);
async function isOwner() {
  const { data: session } = await auth.getSession();
  const allowedEmail = (process.env.OWNER_EMAIL || "kobinacole07@gmail.com").toLowerCase();
  return Boolean(session?.user && session.user.email?.toLowerCase() === allowedEmail);
}
export async function PATCH(request: NextRequest) {
  try {
    if (!(await isOwner())) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
    const body = await request.json();
    if (typeof body.id !== "string" || !statuses.has(body.status)) {
      return NextResponse.json({ error: "Invalid order or status." }, { status: 400 });
    }
    const rows = await sql`
      UPDATE public.orders
      SET status = ${body.status},
          completed_at = CASE WHEN ${body.status} = 'completed' THEN COALESCE(completed_at, now()) ELSE NULL END,
          updated_at = now()
      WHERE id = ${body.id}::uuid
      RETURNING id, order_number, status
    `;
    if (!rows.length) return NextResponse.json({ error: "Order not found." }, { status: 404 });
    return NextResponse.json({ order: rows[0] });
  } catch (error) {
    console.error("Order update failed", error);
    return NextResponse.json({ error: "Unable to update this order." }, { status: 500 });
  }
}
