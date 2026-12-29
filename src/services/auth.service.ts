import { cache } from "react";
import { apiClient } from "@/lib/apiClient";
import { API_ENDPOINTS } from "@/constants/endpoints";
import type {
  ApiResponse,
  AuthUser,
  CustomerRegisterPayload,
  DriverRegisterPayload,
  LoginPayload,
} from "@/types/auth";

export async function loginCustomer(payload: LoginPayload) {
  return await apiClient<ApiResponse<AuthUser>>(
    `${API_ENDPOINTS.AUTH.CUSTOMER_LOGIN}`,
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
  );
}

export async function loginDriver(payload: LoginPayload) {
  return await apiClient<ApiResponse<AuthUser>>(
    `${API_ENDPOINTS.AUTH.DRIVER_LOGIN}`,
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
  );
}

export async function registerCustomer(payload: CustomerRegisterPayload) {
  return await apiClient<ApiResponse<AuthUser>>(
    `${API_ENDPOINTS.AUTH.CUSTOMER_REGISTER}`,
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
  );
}

export async function registerDriver(payload: DriverRegisterPayload) {
  return await apiClient<ApiResponse<AuthUser>>(
    `${API_ENDPOINTS.AUTH.DRIVER_REGISTER}`,
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
  );
}

export async function logout() {
  return await apiClient<ApiResponse<null>>(`${API_ENDPOINTS.AUTH.LOGOUT}`, {
    method: "POST",
  });
}

export const getCurrentUser = cache(async (): Promise<AuthUser | null> => {
  try {
    const res = await apiClient<ApiResponse<AuthUser>>(API_ENDPOINTS.AUTH.ME);
    return res.data;
  } catch {
    return null;
  }
});
