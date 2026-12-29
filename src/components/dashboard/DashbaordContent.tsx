import { AuthUser } from "@/types/auth";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/services/auth.service";
import DriverDashboard from "@/components/dashboard/DriverDashboard";
import CustomerDashboard from "@/components/dashboard/CustomerDashboard";
import { LogoutButton } from "../Logout";

export default async function DashboardContent() {
  let profile: AuthUser | null = null;

  try {
    profile = await getCurrentUser();
  } catch {
    redirect("/login");
  }

  if (!profile) {
    redirect("/login");
  }

  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div>
          <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
            {profile.role === "DRIVER" ? "Driver Account" : "Customer Account"}
          </span>
          <h1 className="mt-1 text-2xl font-semibold text-slate-900">
            Welcome back, {profile.full_name}
          </h1>
          <p className="text-sm text-slate-500">
            {profile.email} • {profile.phone}
          </p>
        </div>
        <LogoutButton />
      </header>

      {profile.role === "DRIVER" ? (
        <DriverDashboard driver={profile} />
      ) : (
        <CustomerDashboard customer={profile} />
      )}
    </>
  );
}
