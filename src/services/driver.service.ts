import { apiClient } from "@/lib/apiClient";
import { API_ENDPOINTS } from "@/constants/endpoints";
import { ApiResponse, DriverProfile } from "@/types/auth";

export async function updateDriverAvailability(isAvailable: boolean) {
  return await apiClient<ApiResponse<DriverProfile>>(
    API_ENDPOINTS.DRIVERS.AVAILABILITY,
    {
      method: "PATCH",
      body: JSON.stringify({ isAvailable }),
    },
  );
}

export async function listAvailableDrivers(params: {
  city?: string;
  state?: string;
  page?: string;
  limit?: string;
}) {
  return await apiClient<ApiResponse<DriverProfile[]>>(
    API_ENDPOINTS.DRIVERS.BASE,
    {
      method: "GET",
      params,
    },
  );
}
