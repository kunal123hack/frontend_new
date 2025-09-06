import React from 'react';
import { Internship } from '../../types';
import { MapPin, Clock, DollarSign, Users } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';

interface InternshipCardProps {
  internship: Internship;
}

const InternshipCard: React.FC<InternshipCardProps> = ({ internship }) => {
  const { user } = useAuth();
  const { applications, addApplication } = useData();

  const hasApplied = applications.some(
    app => app.internshipId === internship.id && app.studentId === user?.id
  );

  const handleApply = () => {
    if (!user) {
      toast.error('Please login to apply');
      return;
    }

    if (hasApplied) {
      toast.error('You have already applied to this internship');
      return;
    }

    addApplication({
      internshipId: internship.id,
      studentId: user.id,
      status: 'pending',
      internship,
      student: user,
    });

    toast.success('Application submitted successfully!');
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-semibold text-gray-900">{internship.title}</h3>
          <p className="text-lg text-blue-600 font-medium">{internship.companyName}</p>
        </div>
        <div className="text-right">
          <div className="flex items-center text-green-600 font-semibold">
            <DollarSign className="h-4 w-4 mr-1" />
            ₹{internship.stipend.toLocaleString()}/month
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4 text-sm text-gray-600">
        <div className="flex items-center">
          <Clock className="h-4 w-4 mr-2" />
          {internship.duration}
        </div>
        <div className="flex items-center">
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
              className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <p className="text-gray-600 mb-6">{internship.description}</p>

      <div className="flex justify-between items-center">
        <div className="text-sm text-gray-500">
          Posted {internship.postedAt.toLocaleDateString()}
        </div>
        <button
          onClick={handleApply}
          disabled={hasApplied}
          className={`px-6 py-2 rounded-lg font-medium transition-colors ${
            hasApplied
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          {hasApplied ? 'Applied' : 'Apply Now'}
        </button>
      </div>
    </div>
  );
};

export default InternshipCard;