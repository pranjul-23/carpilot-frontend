import type { DriverProfile } from "@/types/auth";

interface DriverDashboardProps {
  driver: DriverProfile;
}

const DriverDashboard = ({ driver }: DriverDashboardProps) => {
  return (
    <section className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Hourly Rate
          </p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            ₹{Number(driver.hourly_rate).toLocaleString("en-IN")}/hr
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Service Area
          </p>
          <p className="mt-2 text-lg font-semibold text-slate-900">
            {driver.city}, {driver.state}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Availability
          </p>
          <p className="mt-2 text-lg font-semibold text-slate-900">
            {driver.is_available ? "Available for trips" : "Offline"}
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <h2 className="text-base font-semibold text-slate-900">
          License & Verification
        </h2>
        <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm">
          <div>
            <dt className="text-slate-500">License Number</dt>
            <dd className="mt-1 font-medium text-slate-900">
              {driver.license_number}
            </dd>
          </div>
          <div>
            <dt className="text-slate-500">Document Status</dt>
            <dd className="mt-1 font-medium text-slate-900">
              {driver.license_doc_url ? "Uploaded" : "Pending upload"}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
};

export default DriverDashboard;
