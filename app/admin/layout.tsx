import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth/server";
import "./admin.css";

export const metadata: Metadata = {
  title: "Business Desk | Pat Cole's Local Bar & Snacks",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const { data: session } = await auth.getSession();
  const allowedEmail = (process.env.OWNER_EMAIL || "kobinacole07@gmail.com").toLowerCase();

  if (!session?.user) redirect("/owner-login");
  if (session.user.email?.toLowerCase() !== allowedEmail) redirect("/owner-login?denied=1");

  return children;
}