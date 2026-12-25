"use client";

import { createAuthClient } from "@neon/auth/next";

export const authClient = createAuthClient(
  "https://ep-weathered-tree-bh9j4qkl.neonauth.c-10.eu-central-1.aws.neon.tech/neondb/auth"
);