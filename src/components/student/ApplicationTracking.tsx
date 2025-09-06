import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Clock, CheckCircle, XCircle, MapPin, DollarSign } from 'lucide-react';

const ApplicationTracking: React.FC = () => {
  const { user } = useAuth();
  const { applications } = useData();

  const userApplications = applications.filter(app => app.studentId === user?.id);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-600" />;
      case 'accepted':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'rejected':
        return <XCircle className="h-5 w-5 text-red-600" />;
      default:
        return <Clock className="h-5 w-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'accepted':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">My Applications</h2>

      {userApplications.length > 0 ? (
        <div className="space-y-4">
          {userApplications.map((application) => (
            <div key={application.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {application.internship.title}
                  </h3>
                  <p className="text-lg text-blue-600 font-medium">
                    {application.internship.companyName}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  {getStatusIcon(application.status)}
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(application.status)}`}>
                    {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <DollarSign className="h-4 w-4 mr-2" />
                  ₹{application.internship.stipend.toLocaleString()}/month
                </div>
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-2" />
                  {application.internship.location}
                </div>
              </div>

              <div className="flex justify-between items-center text-sm text-gray-500">
                <span>Applied on {application.appliedAt.toLocaleDateString()}</span>
                <span>Duration: {application.internship.duration}</span>
              </div>

              {application.feedback && (
                <div className="mt-4 p-4 bg-red-50 rounded-lg">
                  <h4 className="font-medium text-red-900 mb-2">Feedback:</h4>
                  <p className="text-red-700">{application.feedback}</p>
                  {application.status === 'rejected' && (
                    <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                      <h5 className="font-medium text-blue-900">Recommended Action:</h5>
                      <p className="text-blue-700 text-sm mt-1">
                        Based on your feedback, we recommend taking an AI-based skill assessment to improve your profile.
                      </p>
                      <button className="mt-2 text-blue-600 hover:text-blue-800 text-sm font-medium">
                        Take Assessment →
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Applications Yet</h3>
          <p className="text-gray-600 mb-4">
            You haven't applied to any internships yet. Start exploring opportunities!
          </p>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Browse Internships
          </button>
        </div>
      )}
    </div>
  );
};

export default ApplicationTracking;