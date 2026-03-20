import DashboardClient from "@/components/DashboardClient";

export default function Dashboard() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <p className="text-xs font-bold tracking-widest uppercase text-[#0D3B44] mb-2">
          Dashboard
        </p>
        <h1 className="text-4xl font-bold text-[#0D3B44] mb-2">
          Welcome Back, Dev User
        </h1>
        <p className="text-gray-500">Continue your learning journey.</p>
      </div>

      <DashboardClient />
    </main>
  );
}
