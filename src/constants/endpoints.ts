export const API_ENDPOINTS = {
  AUTH: {
    CUSTOMER_LOGIN: "/auth/customer/login",
    CUSTOMER_REGISTER: "/auth/customer/register",
    DRIVER_LOGIN: "/auth/driver/login",
    DRIVER_REGISTER: "/auth/driver/register",
    ME: "/auth/me",
    LOGOUT: "/auth/logout",
  },
  DRIVERS: {
    BASE: "/drivers",
    AVAILABILITY: "/drivers/me/availability",
    BY_ID: (id: string) => `/drivers/${id}`,
  },
  UPLOADS: {
    LICENSE: "/uploads/license",
  },
  BOOKINGS: {
    BASE: "/bookings",
    MY_BOOKINGS: "/bookings/me",
  },
} as const;
