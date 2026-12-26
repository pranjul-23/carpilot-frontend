import { z } from "zod";

import type {
  DriverRegisterPayload,
  UserRole,
  RegisterActionState,
} from "@/types/auth";
import { registerCustomer, registerDriver } from "@/services/auth.service";
import {
  registerCustomerSchema,
  registerDriverSchema,
} from "@/schema/auth.schema";

export async function registerFormAction(
  _prevState: RegisterActionState,
  formData: FormData,
  role: UserRole,
  licenseDocKey: string,
) {
  const values: DriverRegisterPayload = {
    fullName: ((formData.get("fullName") as string) ?? "").trim(),
    email: ((formData.get("email") as string) ?? "").trim(),
    phone: ((formData.get("phone") as string) ?? "").trim(),
    password: (formData.get("password") as string) ?? "",
    state: ((formData.get("state") as string) ?? "").trim(),
    city: ((formData.get("city") as string) ?? "").trim(),
    licenseNumber: ((formData.get("licenseNumber") as string) ?? "").trim(),
    hourlyRate: Number(formData.get("hourlyRate") || 0),
    licenseDocUrl: ((licenseDocKey as string) ?? "").trim(),
  };

  if (role === "CUSTOMER") {
    const parsed = registerCustomerSchema.safeParse(values);

    if (!parsed?.success) {
      return {
        success: false,
        errors: z.flattenError(parsed?.error).fieldErrors,
        values,
      };
    }

    try {
      await registerCustomer(parsed.data);
      return {
        success: true,
        errors: {},
        values,
      };
    } catch (err) {
      return {
        success: false,
        errors: {
          _form: [err instanceof Error ? err.message : "Registration failed."],
        },
        values,
      };
    }
  }

  const parsed = registerDriverSchema.safeParse(values);

  if (!parsed?.success) {
    return {
      success: false,
      errors: z.flattenError(parsed?.error).fieldErrors,
      values,
    };
  }

  try {
    await registerDriver(parsed.data);
    return {
      success: true,
      errors: {},
      values,
    };
  } catch (err) {
    return {
      success: false,
      errors: {
        _form: [err instanceof Error ? err.message : "Registration failed."],
      },
      values,
    };
  }
}
