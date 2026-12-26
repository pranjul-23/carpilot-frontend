import Link from "next/link";
import type { CustomerProfile } from "@/types/auth";

interface CustomerDashboardProps {
  customer: CustomerProfile;
}

const CustomerDashboard = ({ customer }: CustomerDashboardProps) => {
  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <h2 className="text-base font-semibold text-slate-900">
          Book a Verified Driver
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Find available drivers in your city for hourly or outstation trips.
        </p>
        <div className="mt-4">
          <Link
            href="/drivers"
            className="inline-flex items-center rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            Browse Drivers
          </Link>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <h2 className="text-base font-semibold text-slate-900">
          Recent Bookings
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          No bookings yet for {customer.full_name}. Your upcoming and completed trips will appear here.
        </p>
      </div>
    </section>
  );
};

export default CustomerDashboard;
