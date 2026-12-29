import Link from "next/link";
import type { DriverProfile } from "@/types/auth";

interface DriverCardProps {
  driver: DriverProfile;
}

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function formatHourlyRate(rate: string): string {
  const numericRate = Number.parseFloat(rate);
  if (Number.isNaN(numericRate)) return `₹${rate}`;

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(numericRate);
}

export function DriverCard({ driver }: DriverCardProps) {
  const formattedCity =
    driver.city.charAt(0).toUpperCase() + driver.city.slice(1);

  return (
    <article className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-gray-300 hover:shadow-md">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              aria-hidden="true"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white"
            >
              {getInitials(driver.full_name)}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-semibold text-gray-900">
                  {driver.full_name}
                </h2>
                {driver.is_verified && (
                  <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                    Verified
                  </span>
                )}
              </div>

              <p className="mt-0.5 text-sm text-gray-500">
                {formattedCity}, {driver.state}
              </p>
            </div>
          </div>

          <span
            className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
              driver.is_available
                ? "bg-green-50 text-green-700 ring-1 ring-inset ring-green-600/20"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            {driver.is_available ? "Available" : "Unavailable"}
          </span>
        </div>

        <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-gray-100 pt-4 text-sm">
          <div>
            <dt className="text-xs text-gray-500">Hourly Rate</dt>
            <dd className="mt-0.5 font-semibold text-gray-900">
              {formatHourlyRate(driver.hourly_rate)}
              <span className="text-xs font-normal text-gray-500"> / hr</span>
            </dd>
          </div>

          <div>
            <dt className="text-xs text-gray-500">License No.</dt>
            <dd className="mt-0.5 font-mono text-xs font-medium text-gray-700">
              {driver.license_number}
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-5 pt-3">
        <Link
          href={`/drivers/${driver.id}`}
          aria-disabled={!driver.is_available}
          className={`inline-flex w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-medium transition ${
            driver.is_available
              ? "bg-slate-900 text-white hover:bg-slate-800"
              : "pointer-events-none bg-gray-100 text-gray-400"
          }`}
        >
          {driver.is_available ? "View & Book Driver" : "Currently Unavailable"}
        </Link>
      </div>
    </article>
  );
}
