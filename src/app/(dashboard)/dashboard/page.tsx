// import DashboardOverview from "@/components/dashboard/dashboard-overview";
import DashboardOverview from "@/src/components/dashboard/dashboard-overview";


export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
        <p className="mt-2 text-slate-600">
          Continue your personalized learning journey.
        </p>

        <div className="mt-8">
          <DashboardOverview />
        </div>
      </div>
    </main>
  );
}