import { apiClient } from "@/lib/apiClient";
import { API_ENDPOINTS } from "@/constants/endpoints";
import { ApiResponse, DriverProfile } from "@/types/auth";

export async function updateDriverAvailability(isAvailable: boolean) {
  apiClient<ApiResponse<DriverProfile>>(API_ENDPOINTS.DRIVERS.AVAILABILITY, {
    method: "PATCH",
    body: JSON.stringify({ isAvailable }),
  });
}
