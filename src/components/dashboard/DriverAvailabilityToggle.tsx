"use client";

import { useOptimistic, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { updateDriverAvailability } from "@/services/driver.service";

type DriverAvailabilityToggleProps = {
  isAvailable: boolean;
};

const DriverAvailabilityToggle = ({
  isAvailable,
}: DriverAvailabilityToggleProps) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [optimisticAvailable, setOptimisticAvailable] =
    useOptimistic(isAvailable);

  const handleToggle = () => {
    const nextState = !optimisticAvailable;
    setError(null);

    startTransition(async () => {
      setOptimisticAvailable(nextState);
      try {
        await updateDriverAvailability(nextState);
        router.refresh();
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to update availability",
        );
      }
    });
  };

  return (
    <div className="flex flex-col items-end gap-1.5">
      <div className="flex items-center gap-3">
        <span
          className={`inline-flex items-center gap-1.5 text-sm font-medium ${
            optimisticAvailable ? "text-emerald-700" : "text-slate-500"
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              optimisticAvailable ? "bg-emerald-500" : "bg-slate-400"
            }`}
          />
          {optimisticAvailable ? "Online • Accepting Rides" : "Offline"}
        </span>

        <button
          type="button"
          role="switch"
          aria-checked={optimisticAvailable}
          aria-label="Toggle driver availability"
          disabled={isPending}
          onClick={handleToggle}
          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 disabled:cursor-not-allowed disabled:opacity-60 ${
            optimisticAvailable ? "bg-emerald-600" : "bg-slate-300"
          }`}
        >
          <span
            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition duration-200 ${
              optimisticAvailable ? "translate-x-5" : "translate-x-0"
            }`}
          />
        </button>
      </div>

      {error && (
        <p role="alert" className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
};

export default DriverAvailabilityToggle;
