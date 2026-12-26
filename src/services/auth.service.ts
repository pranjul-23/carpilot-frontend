import { apiClient } from "@/lib/apiClient";
import { API_ENDPOINTS } from "@/constants/endpoints";
import type {
  ApiResponse,
  AuthUser,
  CustomerProfile,
  CustomerRegisterPayload,
  DriverProfile,
  DriverRegisterPayload,
  LoginPayload,
} from "@/types/auth";

export const loginCustomer = (payload: LoginPayload) =>
  apiClient<ApiResponse<AuthUser>>(`${API_ENDPOINTS.AUTH.CUSTOMER_LOGIN}`, {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const loginDriver = (payload: LoginPayload) =>
  apiClient<ApiResponse<AuthUser>>(`${API_ENDPOINTS.AUTH.DRIVER_LOGIN}`, {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const registerCustomer = (payload: CustomerRegisterPayload) =>
  apiClient<ApiResponse<AuthUser>>(`${API_ENDPOINTS.AUTH.CUSTOMER_REGISTER}`, {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const registerDriver = (payload: DriverRegisterPayload) =>
  apiClient<ApiResponse<AuthUser>>(`${API_ENDPOINTS.AUTH.DRIVER_REGISTER}`, {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const logout = () =>
  apiClient<ApiResponse<null>>(`${API_ENDPOINTS.AUTH.LOGOUT}`, {
    method: "POST",
  });
