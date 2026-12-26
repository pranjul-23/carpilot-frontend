"use client";

import { useState, useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import FileUpload from "@/components/FileUpload";
import {
  getStatesOfCountry,
  getCitiesOfState,
  type IState,
  type ICity,
} from "@countrystatecity/countries-browser";

import type {
  UserRole,
  DriverRegisterPayload,
  RegisterActionState,
} from "@/types/auth";

import { registerFormAction } from "@/actions/registerFormAction";
import FieldError from "@/components/FieldError";

const userTabs: UserRole[] = ["CUSTOMER", "DRIVER"];

const defaultValues: DriverRegisterPayload = {
  fullName: "",
  phone: "",
  email: "",
  password: "",
  state: "",
  city: "",
  licenseNumber: "",
  hourlyRate: 0,
  licenseDocUrl: "",
};

const RegisterPage = () => {
  const router = useRouter();
  const [role, setRole] = useState<UserRole>("DRIVER");
  const [licenseDocKey, setLicenseDocKey] = useState<string>("");
  const [states, setStates] = useState<IState[]>([]);
  const [cities, setCities] = useState<ICity[]>([]);

  const [state, formAction, isPending] = useActionState<
    RegisterActionState,
    FormData
  >(
    async (_prevState, formData) => {
      const result = await registerFormAction(
        _prevState,
        formData,
        role,
        licenseDocKey,
      );

      if (result.success) {
        router.push("/dashboard");
        router.refresh();
      }
      return result;
    },
    { success: false, errors: {}, values: defaultValues },
  );

  useEffect(() => {
    let active = true;
    getStatesOfCountry("IN").then((data) => {
      if (active) setStates(data);
    });

    return () => {
      active = false;
    };
  }, []);

  const handleStateChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const stateName = e.target.value;
    const isoCode = states.find((s) => s.name === stateName)?.iso2 ?? "";

    if (!isoCode) {
      setCities([]);
      return;
    }

    const data = await getCitiesOfState("IN", isoCode);
    setCities(data);
  };

  const handleFileChange = (objectKey: string) => {
    setLicenseDocKey(objectKey);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-slate-900">
            Create your CarPilot account
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Register as a driver or customer to get started
          </p>
        </div>

        {/* Role Switcher */}
        <div className="mb-6 grid grid-cols-2 rounded-lg bg-slate-100 p-1">
          {userTabs.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setRole(item)}
              className={`rounded-md py-2 text-sm font-medium transition cursor-pointer ${
                role === item
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {item === "DRIVER" ? "Driver" : "Customer"}
            </button>
          ))}
        </div>

        <form key={role} action={formAction} noValidate className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label
                htmlFor="fullName"
                className="block text-sm font-medium text-slate-700"
              >
                Full Name
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                defaultValue={state.values?.fullName}
                placeholder="Pranjul Kumar"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-900"
              />
              <FieldError message={state.errors.fullName?.[0]} />
            </div>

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
                defaultValue={state.values?.phone}
                placeholder="9559454955"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-900"
              />
              <FieldError message={state.errors.phone?.[0]} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                defaultValue={state.values?.email}
                placeholder="you@example.com"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-900"
              />
              <FieldError message={state.errors.email?.[0]} />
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
                minLength={6}
                placeholder="Min. 6 characters"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-900"
              />
              <FieldError message={state.errors.password?.[0]} />
            </div>
          </div>

          {role === "DRIVER" && (
            <>
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label
                    htmlFor="state"
                    className="block text-sm font-medium text-slate-700"
                  >
                    State
                  </label>
                  <select
                    id="state"
                    key={states.length}
                    name="state"
                    defaultValue={state.values.state}
                    onChange={handleStateChange}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-900"
                  >
                    <option value="">Select State</option>
                    {states.map((st) => (
                      <option key={st.iso2} value={st.name}>
                        {st.name}
                      </option>
                    ))}
                  </select>
                  <FieldError message={state.errors.state?.[0]} />
                </div>
                <div>
                  <label
                    htmlFor="city"
                    className="block text-sm font-medium text-slate-700"
                  >
                    City
                  </label>
                  <select
                    id="city"
                    name="city"
                    defaultValue={state.values.city ?? ""}
                    disabled={cities.length === 0}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-900"
                  >
                    <option value="">Select City</option>
                    {cities.map((st) => (
                      <option key={st.id} value={st.name}>
                        {st.name}
                      </option>
                    ))}
                  </select>
                  <FieldError message={state.errors.city?.[0]} />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="licenseNumber"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Driving License Number
                  </label>
                  <input
                    id="licenseNumber"
                    name="licenseNumber"
                    type="text"
                    required
                    defaultValue={state.values?.licenseNumber}
                    placeholder="KA0120200012345"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-900"
                  />
                  <FieldError message={state.errors.licenseNumber?.[0]} />
                </div>

                <div>
                  <label
                    htmlFor="hourlyRate"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Hourly Rate (INR)
                  </label>
                  <input
                    id="hourlyRate"
                    name="hourlyRate"
                    type="number"
                    required
                    min={1}
                    step="any"
                    defaultValue={state.values?.hourlyRate || ""}
                    placeholder="350"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-900"
                  />
                  <FieldError message={state.errors.hourlyRate?.[0]} />
                </div>
              </div>

              <div>
                <label
                  htmlFor="licenseDoc"
                  className="block text-sm font-medium text-slate-700"
                >
                  Driving License Document
                </label>
                <FileUpload onUploadSuccess={handleFileChange} />
                <FieldError message={state.errors.licenseDocUrl?.[0]} />
              </div>
            </>
          )}

          {state.errors._form?.[0] && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
              {state.errors._form[0]}
            </div>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending
              ? "Creating account..."
              : `Register as ${role === "DRIVER" ? "Driver" : "Customer"}`}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-slate-900 underline-offset-4 hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
};

export default RegisterPage;
