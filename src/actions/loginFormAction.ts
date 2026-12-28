import { z } from "zod";
import { UserRole, LoginActionState } from "@/types/auth";
import { loginSchema } from "@/schema/auth.schema";
import { loginDriver, loginCustomer } from "@/services/auth.service";

export async function loginFormAction(
  _prevState: LoginActionState,
  formData: FormData,
  role: UserRole,
) {
  const values = {
    phone: ((formData.get("phone") as string) ?? "").trim(),
    password: ((formData.get("password") as string) ?? "").trim(),
  };

  if (role === "DRIVER") {
    const parsed = loginSchema.safeParse(values);

    if (!parsed.success) {
      return {
        success: false,
        errors: z.flattenError(parsed.error).fieldErrors,
        values,
      };
    }

    try {
      await loginDriver(parsed.data);
      return {
        success: true,
        errors: {},
        values,
      };
    } catch (err) {
      return {
        success: false,
        errors: {
          _form: [err instanceof Error ? err.message : "Login failed."],
        },
        values,
      };
    }
  }

  const parsed = loginSchema.safeParse(values);

  if (!parsed.success) {
    return {
      success: false,
      errors: z.flattenError(parsed.error).fieldErrors,
      values,
    };
  }

  try {
    await loginCustomer(parsed.data);
    return {
      success: true,
      errors: {},
      values,
    };
  } catch (err) {
    return {
      success: false,
      errors: {
        _form: [err instanceof Error ? err.message : "Login failed."],
      },
      values,
    };
  }
}
