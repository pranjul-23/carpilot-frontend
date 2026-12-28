"use client";

import { useState, useActionState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { UserRole, LoginActionState, LoginPayload } from "@/types/auth";
import RoleSwitcher from "@/components/RoleSwitcher";
import { loginFormAction } from "@/actions/loginFormAction";
import FieldError from "@/components/FieldError";

const defaultValues: LoginPayload = {
  phone: "",
  password: "",
};

const initialState: LoginActionState = {
  success: false,
  errors: {},
  values: defaultValues,
};

const LoginPage = () => {
  const router = useRouter();
  const [role, setRole] = useState<UserRole>("DRIVER");

  const [state, formAction, isPending] = useActionState<
    LoginActionState,
    FormData
  >(async (_prevState, formData) => {
    const result = await loginFormAction(_prevState, formData, role);

    if (result.success) {
      router.push("/dashboard");
      router.refresh();
    }
    return result;
  }, initialState);

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-slate-900">
            Sign in to CarPilot
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Choose your account type to continue
          </p>
        </div>

        {/* Role Switcher */}
        <RoleSwitcher role={role} onRoleChange={(role) => setRole(role)} />

        <form key={role} action={formAction} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-slate-700"
            >
              Phone Number
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              defaultValue={state.values.phone}
              placeholder="e.g. 9559454955"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-900"
            />
            <FieldError message={state.errors.phone?.[0]} />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-slate-700"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              defaultValue={state.values.password}
              placeholder="Enter your password"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-900"
            />
            <FieldError message={state.errors.password?.[0]} />
          </div>

          {state.errors._form?.[0] && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
              {state.errors._form?.[0]}
            </div>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending
              ? "Signing in..."
              : `Sign in as ${role === "DRIVER" ? "Driver" : "Customer"}`}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-medium text-slate-900 underline-offset-4 hover:underline"
          >
            Register
          </Link>
        </p>
      </div>
    </main>
  );
};

export default LoginPage;
