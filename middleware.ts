import { auth } from "@/lib/auth/server";

export default auth.middleware({
  loginUrl: "/owner-login",
});

export const config = {
  matcher: ["/admin/:path*"],
};