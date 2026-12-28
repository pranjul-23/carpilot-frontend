import type { DriverProfile } from "@/types/auth";
import DriverAvailabilityToggle from "./DriverAvailabilityToggle";

type DriverDashboardProps = {
  driver: DriverProfile;
};

const DriverDashboard = ({ driver }: DriverDashboardProps) => {
  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Availability Status
          </h2>
          <p className="text-sm text-slate-500">
            Go online to receive trip requests from car owners near you
          </p>
        </div>

        <DriverAvailabilityToggle isAvailable={driver.is_available ?? false} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
            License Number
          </p>
          <p className="mt-1 text-base font-semibold text-slate-900">
            {driver.license_number}
          </p>
        </div>

        {/* <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
            Experience
          </p>
          <p className="mt-1 text-base font-semibold text-slate-900">
            {driver.experience_years} yrs
          </p>
        </div> */}

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
            Verification
          </p>
          <p className="mt-1 text-base font-semibold text-slate-900">
            {driver.is_verified ? "Verified" : "Pending Review"}
          </p>
        </div>
      </div>
    </section>
  );
};

export default DriverDashboard;
