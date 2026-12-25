import { NextResponse } from "next/server";
import { auth } from "@/lib/auth/server";
import { sql } from "@/lib/db";

export const dynamic = "force-dynamic";

async function requireOwner() {
  const { data: session } = await auth.getSession();
  const allowedEmail = (process.env.OWNER_EMAIL || "kobinacole07@gmail.com").toLowerCase();
  if (!session?.user || session.user.email?.toLowerCase() !== allowedEmail) {
    return false;
  }
  return true;
}

export async function GET() {
  try {
    if (!(await requireOwner())) {
      return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
    }

    const [products, orders, expenses, inventory, events, totals] = await Promise.all([
      sql`SELECT id, name, category, description, price, sizes, image_url, is_available, track_stock, display_order FROM public.products ORDER BY display_order, name`,
      sql`SELECT id, order_number, customer_name, customer_phone, order_type, delivery_location, status, payment_status, payment_method, subtotal, delivery_fee, total_amount, amount_paid, notes, ordered_at FROM public.orders ORDER BY ordered_at DESC LIMIT 100`,
      sql`SELECT id, description, category, amount, payment_method, expense_date, notes FROM public.expenses ORDER BY expense_date DESC, created_at DESC LIMIT 100`,
      sql`SELECT id, name, unit, quantity_on_hand, reorder_level, unit_cost, is_active, notes FROM public.inventory_items WHERE is_active = true ORDER BY name`,
      sql`SELECT id, contact_name, contact_phone, occasion, event_date, location, estimated_guests, requested_items, quoted_amount, deposit_amount, balance_amount, status, notes FROM public.events ORDER BY event_date NULLS LAST, created_at DESC LIMIT 100`,
      sql`SELECT
        COALESCE((SELECT SUM(total_amount) FROM public.orders WHERE payment_status = 'paid' AND ordered_at >= date_trunc('day', now())), 0)::numeric AS sales_today,
        (SELECT COUNT(*) FROM public.orders WHERE status NOT IN ('completed','cancelled'))::int AS open_orders,
        COALESCE((SELECT SUM(amount) FROM public.expenses WHERE expense_date >= date_trunc('month', CURRENT_DATE)), 0)::numeric AS expenses_month,
        (SELECT COUNT(*) FROM public.inventory_items WHERE is_active = true AND quantity_on_hand <= reorder_level)::int AS low_stock
      `
    ]);

    return NextResponse.json({ products, orders, expenses, inventory, events, totals: totals[0] });
  } catch (error) {
    console.error("Owner data load failed", error);
    return NextResponse.json({ error: "Unable to load business records." }, { status: 500 });
  }
}
