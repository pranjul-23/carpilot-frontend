export type UserRole = "CUSTOMER" | "DRIVER";

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

interface BaseProfile {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  created_at: string;
}

export interface CustomerProfile extends BaseProfile {
  role: "CUSTOMER";
}

export interface DriverProfile extends BaseProfile {
  role: "DRIVER";
  state: string;
  city: string;
  license_number: string;
  license_doc_url?: string | null;
  hourly_rate: number | string;
  is_available?: boolean;
  is_verified?: boolean;
}

export type AuthUser = CustomerProfile | DriverProfile;

export interface LoginPayload {
  phone: string;
  password: string;
}

export interface CustomerRegisterPayload {
  fullName: string;
  email: string;
  phone: string;
  password: string;
}

export interface DriverRegisterPayload extends CustomerRegisterPayload {
  state: string;
  city: string;
  licenseNumber: string;
  hourlyRate: number;
  licenseDocUrl?: string;
}

export interface RegisterActionState {
  success: boolean;
  errors: Record<string, string[] | undefined>;
  values: Partial<DriverRegisterPayload>;
}

export interface LoginActionState {
  success: boolean;
  errors: Record<string, string[] | undefined>;
  values: Partial<LoginPayload>;
}
