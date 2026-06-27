import dynamic from 'next/dynamic';

const AdminDashboard = dynamic(() => import('../../components/admin/AdminDashboard'), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen bg-navy flex items-center justify-center">
      <p className="font-orbitron text-cyan animate-pulse">Loading Aquamedi Admin...</p>
    </div>
  ),
});

export default function AdminDashboardPage() {
  return <AdminDashboard />;
}
