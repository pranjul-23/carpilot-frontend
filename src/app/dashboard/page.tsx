import { Suspense } from "react";

import DashboardSkeleton from "@/components/dashboard/DashboardSkeleton";
import DashboardContent from "@/components/dashboard/DashbaordContent";

const DashboardPage = async () => {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <Suspense fallback={<DashboardSkeleton />}>
          <DashboardContent />
        </Suspense>
      </div>
    </main>
  );
};

export default DashboardPage;
