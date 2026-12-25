import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth/server";
import { sql } from "@/lib/db";

const categories = new Set(["ingredients", "packaging", "transport", "utilities", "labour", "equipment", "other"]);
const methods = new Set(["cash", "mobile_money", "other"]);

async function isOwner() {
  const { data: session } = await auth.getSession();
  const allowedEmail = (process.env.OWNER_EMAIL || "kobinacole07@gmail.com").toLowerCase();
  return Boolean(session?.user && session.user.email?.toLowerCase() === allowedEmail);
}

export async function POST(request: NextRequest) {
  try {
    if (!(await isOwner())) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });

    const body = await request.json();
    const description = typeof body.description === "string" ? body.description.trim() : "";
    const amount = Number(body.amount);
    const category = typeof body.category === "string" ? body.category : "other";
    const paymentMethod = typeof body.payment_method === "string" ? body.payment_method : null;
    const notes = typeof body.notes === "string" ? body.notes.trim() : null;

    if (!description || description.length > 240 || !Number.isFinite(amount) || amount <= 0 || !categories.has(category)) {
      return NextResponse.json({ error: "Enter a description, valid amount and expense category." }, { status: 400 });
    }
    if (paymentMethod && !methods.has(paymentMethod)) {
      return NextResponse.json({ error: "Choose cash or Mobile Money." }, { status: 400 });
    }

    const rows = await sql`
      INSERT INTO public.expenses (description, category, amount, payment_method, notes)
      VALUES (${description}, ${category}, ${amount}, ${paymentMethod}, ${notes})
      RETURNING id, description, category, amount, payment_method, expense_date, notes
    `;
    return NextResponse.json({ expense: rows[0] }, { status: 201 });
  } catch (error) {
    console.error("Expense save failed", error);
    return NextResponse.json({ error: "Unable to save this expense." }, { status: 500 });
  }
}
