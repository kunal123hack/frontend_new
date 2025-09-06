import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Building, Users, FileText, CheckCircle } from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const { internships, applications } = useData();

  const adminInternships = internships.filter(internship => internship.postedBy === user?.id);
  const adminApplications = applications.filter(app => 
    adminInternships.some(internship => internship.id === app.internshipId)
  );

  const stats = [
    {
      name: 'Active Internships',
      value: adminInternships.length,
      icon: Building,
      color: 'text-blue-600',
      bg: 'bg-blue-100',
    },
    {
      name: 'Total Applications',
      value: adminApplications.length,
      icon: FileText,
      color: 'text-green-600',
      bg: 'bg-green-100',
    },
    {
      name: 'Pending Reviews',
      value: adminApplications.filter(app => app.status === 'pending').length,
      icon: Users,
      color: 'text-yellow-600',
      bg: 'bg-yellow-100',
    },
    {
      name: 'Approved',
      value: adminApplications.filter(app => app.status === 'accepted').length,
      icon: CheckCircle,
      color: 'text-purple-600',
      bg: 'bg-purple-100',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome, {user?.name}!
        </h1>
        <p className="text-gray-600 mt-2">
          Manage your internship postings and review applications.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center">
                <div className={`${stat.bg} p-3 rounded-lg`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-500">{stat.name}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Applications</h3>
          {adminApplications.length > 0 ? (
            <div className="space-y-3">
              {adminApplications.slice(0, 3).map((application) => (
                <div key={application.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{application.student.name}</p>
                    <p className="text-sm text-gray-500">{application.internship.title}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    application.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    application.status === 'accepted' ? 'bg-green-100 text-green-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {application.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No applications yet.</p>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-4">
            <button className="w-full p-4 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors text-left">
              <h4 className="font-medium">Post New Internship</h4>
              <p className="text-sm text-blue-600">Create a new internship opportunity</p>
            </button>
            <button className="w-full p-4 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors text-left">
              <h4 className="font-medium">Review Applications</h4>
              <p className="text-sm text-green-600">Review and manage pending applications</p>
            </button>
            <button className="w-full p-4 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors text-left">
              <h4 className="font-medium">Analytics Dashboard</h4>
              <p className="text-sm text-purple-600">View detailed performance metrics</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;