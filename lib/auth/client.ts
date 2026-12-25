"use client";

import { createAuthClient } from "@neon/auth/next";

// The Next.js adapter proxies requests through /api/auth and reads the
// server-side NEON_AUTH_BASE_URL configuration. It must be initialized
// without passing the raw Neon Auth URL.
export const authClient = createAuthClient();
