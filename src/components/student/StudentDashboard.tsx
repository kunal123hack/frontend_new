import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { BookOpen, FileText, User, TrendingUp } from 'lucide-react';

const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const { applications, internships } = useData();

  const userApplications = applications.filter(app => app.studentId === user?.id);
  const pendingApps = userApplications.filter(app => app.status === 'pending').length;
  const acceptedApps = userApplications.filter(app => app.status === 'accepted').length;

  const stats = [
    {
      name: 'Available Internships',
      value: internships.length,
      icon: BookOpen,
      color: 'text-blue-600',
      bg: 'bg-blue-100',
    },
    {
      name: 'Applications Sent',
      value: userApplications.length,
      icon: FileText,
      color: 'text-green-600',
      bg: 'bg-green-100',
    },
    {
      name: 'Pending Reviews',
      value: pendingApps,
      icon: TrendingUp,
      color: 'text-yellow-600',
      bg: 'bg-yellow-100',
    },
    {
      name: 'Accepted',
      value: acceptedApps,
      icon: User,
      color: 'text-purple-600',
      bg: 'bg-purple-100',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-gray-600 mt-2">
          Here's an overview of your internship journey.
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
          {userApplications.length > 0 ? (
            <div className="space-y-3">
              {userApplications.slice(0, 3).map((application) => (
                <div key={application.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{application.internship.title}</p>
                    <p className="text-sm text-gray-500">{application.internship.companyName}</p>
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
            <p className="text-gray-500">No applications yet. Start applying to internships!</p>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recommended Actions</h3>
          <div className="space-y-4">
            {!user?.education && (
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-900">Complete Your Profile</h4>
                <p className="text-sm text-blue-700 mt-1">
                  Add your education details to get better recommendations.
                </p>
              </div>
            )}
            {!user?.skills?.length && (
              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-medium text-green-900">Add Your Skills</h4>
                <p className="text-sm text-green-700 mt-1">
                  Highlight your abilities to match with relevant internships.
                </p>
              </div>
            )}
            {!user?.resumeUrl && (
              <div className="p-4 bg-purple-50 rounded-lg">
                <h4 className="font-medium text-purple-900">Upload Your Resume</h4>
                <p className="text-sm text-purple-700 mt-1">
                  Upload your resume to increase your chances of selection.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;