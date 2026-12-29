import { Suspense } from "react";
import type { DriversSearchParams } from "@/types/driver";
import { DriversList } from "@/components/drivers/DriversList";

export default function DriversPage({
  searchParams,
}: {
  searchParams: DriversSearchParams;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          Available Drivers
        </h1>
        <p className="mt-1.5 text-sm text-gray-600">
          Select a verified driver in your city to view details and book by the
          hour.
        </p>
      </header>

      <Suspense fallback={<div>Loading...</div>}>
        <DriversList searchParams={searchParams} />
      </Suspense>
    </section>
  );
}
