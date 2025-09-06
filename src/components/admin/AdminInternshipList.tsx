import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { MapPin, Clock, DollarSign, Users, Eye } from 'lucide-react';

const AdminInternshipList: React.FC = () => {
  const { user } = useAuth();
  const { internships, applications } = useData();

  const adminInternships = internships.filter(internship => internship.postedBy === user?.id);

  const getApplicationCount = (internshipId: string) => {
    return applications.filter(app => app.internshipId === internshipId).length;
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">My Internships</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          Post New Internship
        </button>
      </div>

      {adminInternships.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {adminInternships.map((internship) => (
            <div key={internship.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{internship.title}</h3>
                  <p className="text-gray-600">{internship.companyName}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">
                    {getApplicationCount(internship.id)} applications
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <DollarSign className="h-4 w-4 mr-2" />
                  ₹{internship.stipend.toLocaleString()}/month
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-2" />
                  {internship.duration}
                </div>
                <div className="flex items-center col-span-2">
                  <MapPin className="h-4 w-4 mr-2" />
                  {internship.location}
                </div>
              </div>

              <div className="mb-4">
                <h4 className="font-medium text-gray-900 mb-2">Required Skills:</h4>
                <div className="flex flex-wrap gap-2">
                  {internship.requiredSkills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-gray-600 mb-4 line-clamp-2">{internship.description}</p>

              <div className="flex justify-between items-center">
                <div className="text-sm text-gray-500">
                  Posted {internship.postedAt.toLocaleDateString()}
                </div>
                <div className="flex space-x-2">
                  <button className="flex items-center px-3 py-1 text-blue-600 border border-blue-600 rounded hover:bg-blue-50 transition-colors">
                    <Eye className="h-4 w-4 mr-1" />
                    View
                  </button>
                  <button className="px-3 py-1 text-gray-600 border border-gray-300 rounded hover:bg-gray-50 transition-colors">
                    Edit
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <Building className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Internships Posted</h3>
          <p className="text-gray-600 mb-4">
            You haven't posted any internships yet. Start by creating your first internship posting.
          </p>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Post Your First Internship
          </button>
        </div>
      )}
    </div>
  );
};

export default AdminInternshipList;