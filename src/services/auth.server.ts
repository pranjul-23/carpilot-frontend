// src/services/auth.server.ts
import "server-only";
import { cache } from "react";
import { serverClient } from "@/lib/serverClient";
import { API_ENDPOINTS } from "@/constants/endpoints";
import type { ApiResponse, AuthUser } from "@/types/auth";

export const getCurrentUser = cache(async (): Promise<AuthUser | null> => {
  try {
    const res = await serverClient<ApiResponse<AuthUser>>(
      API_ENDPOINTS.AUTH.ME,
    );
    return res.data;
  } catch {
    return null;
  }
});
