import React, { useState } from 'react';
import AdminDashboard from './AdminDashboard';
import ConstructorDashboard from './ConstructorDashboard';

const DashboardRouter = () => {
  const [userRole, setUserRole] = useState<'admin' | 'constructor' | null>(null);

  if (!userRole) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Select Dashboard</h2>
          <div className="space-y-4">
            <button
              onClick={() => setUserRole('admin')}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              Admin Dashboard
            </button>
            <button
              onClick={() => setUserRole('constructor')}
              className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors font-semibold"
            >
              Constructor Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return userRole === 'admin' ? <AdminDashboard /> : <ConstructorDashboard />;
};

export default DashboardRouter;