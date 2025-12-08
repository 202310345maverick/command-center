import Header from '@/components/organisms/Header/Header';
import Sidebar from '@/components/organisms/Sidebar';

export default function OperationsLoading() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-gray-200 rounded-xl h-[600px]"></div>
              <div className="space-y-6">
                <div className="bg-gray-200 rounded-xl h-64"></div>
                <div className="bg-gray-200 rounded-xl h-48"></div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}