import { useAuthStore } from "@/store/useAuthStore";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  // const user = useAuthStore((state) => state.user);

  return (
    <main className="min-h-screen bg-gray-50 p-8 md:p-12 text-gray-800">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">System Dashboard</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Your Profile</h2>
            <p className="text-gray-500 mt-2 text-sm">Manage your CV and portfolio. Configure public visibility setups.</p>
            <a href="/cv/builder">
              <Button variant="outline" className="mt-4 w-full">Edit Profile</Button>
            </a>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Expert Search</h2>
            <p className="text-gray-500 mt-2 text-sm">Find domain experts through our deep Elasticsearch bindings.</p>
            <a href="/search-profile">
              <Button variant="outline" className="mt-4 w-full">Search Now</Button>
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
