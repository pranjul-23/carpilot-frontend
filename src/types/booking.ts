export type TransmissionType = "MANUAL" | "AUTOMATIC";

export type BookingStatus =
  | "PENDING"
  | "ACCEPTED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED";

export interface CreateBookingPayload {
  pickup_location: string;
  drop_location: string;
  duration_hours: number;
  transmission_type: TransmissionType;
  notes?: string;
}

export interface Booking {
  id: string;
  customer_id: string;
  driver_id: string;
  driver_name?: string | null;
  driver_phone?: string | null;
  pickup_location: string;
  drop_location: string | null;
  duration_hours: number;
  transmission_type: TransmissionType;
  status: BookingStatus;
  notes: string | null;
  created_at: string;
}
