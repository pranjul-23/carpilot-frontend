import type { DriversSearchParams } from "@/types/driver";
import { listAvailableDrivers } from "@/services/driver.service";
import { DriverCard } from "@/components/drivers/DriverCard";

export async function DriversList({
  searchParams,
}: {
  searchParams: DriversSearchParams;
}) {
  const {
    city = "Kanpur",
    state = "Uttar Pradesh",
    page = "1",
    limit = "10",
  } = await searchParams;

  const result = await listAvailableDrivers({ city, state, page, limit });
  const drivers = result?.data ?? [];

  if (drivers.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-10 text-center">
        <p className="text-sm font-medium text-gray-900">
          No drivers available
        </p>
        <p className="mt-1 text-sm text-gray-500">
          Try clearing your location filters or check back shortly.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {drivers.map((driver) => (
        <DriverCard key={driver.id} driver={driver} />
      ))}
    </div>
  );
}
