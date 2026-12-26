import { apiClient } from "@/lib/axios";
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

export async function registerCustomer(payload: CustomerRegisterPayload) {
  const { data } = await apiClient.post<ApiResponse<CustomerProfile>>(
    API_ENDPOINTS.AUTH.CUSTOMER_REGISTER,
    payload,
  );

  return data;
}

export async function loginCustomer(payload: LoginPayload) {
  const { data } = await apiClient.post<ApiResponse<CustomerProfile>>(
    API_ENDPOINTS.AUTH.CUSTOMER_LOGIN,
    payload,
  );
  return data;
}

export async function registerDriver(payload: DriverRegisterPayload) {
  const { data } = await apiClient.post<ApiResponse<DriverProfile>>(
    API_ENDPOINTS.AUTH.DRIVER_REGISTER,
    payload,
  );

  return data;
}

export async function loginDriver(payload: LoginPayload) {
  const { data } = await apiClient.post<ApiResponse<LoginPayload>>(
    API_ENDPOINTS.AUTH.DRIVER_LOGIN,
    payload,
  );
  return data;
}

export async function getCurrentUser() {
  const { data } = await apiClient.get<ApiResponse<AuthUser>>(
    API_ENDPOINTS.AUTH.ME,
  );
  return data;
}

export async function logout() {
  const { data } = await apiClient.post<ApiResponse<null>>(
    API_ENDPOINTS.AUTH.LOGOUT,
  );
  return data;
}
