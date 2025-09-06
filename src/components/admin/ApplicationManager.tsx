import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import { User, Mail, Phone, DollarSign, FileText, CheckCircle, XCircle } from 'lucide-react';

const ApplicationManager: React.FC = () => {
  const { user } = useAuth();
  const { applications, updateApplicationStatus, internships } = useData();
  const [feedback, setFeedback] = useState<{ [key: string]: string }>({});

  const adminInternships = internships.filter(internship => internship.postedBy === user?.id);
  const adminApplications = applications.filter(app => 
    adminInternships.some(internship => internship.id === app.internshipId)
  );

  const handleAccept = (applicationId: string) => {
    updateApplicationStatus(applicationId, 'accepted');
    toast.success('Application accepted successfully!');
  };

  const handleReject = (applicationId: string) => {
    const feedbackText = feedback[applicationId];
    if (!feedbackText) {
      toast.error('Please provide feedback before rejecting');
      return;
    }
    updateApplicationStatus(applicationId, 'rejected', feedbackText);
    toast.success('Application rejected with feedback');
    setFeedback({ ...feedback, [applicationId]: '' });
  };

  const updateFeedback = (applicationId: string, text: string) => {
    setFeedback({ ...feedback, [applicationId]: text });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Application Management</h2>

      {adminApplications.length > 0 ? (
        <div className="space-y-6">
          {adminApplications.map((application) => (
            <div key={application.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {application.internship.title}
                  </h3>
                  <p className="text-gray-600">Applied on {application.appliedAt.toLocaleDateString()}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  application.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                  application.status === 'accepted' ? 'bg-green-100 text-green-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-900">Student Information</h4>
                  
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <User className="h-5 w-5 text-gray-400" />
                      <span className="font-medium">{application.student.name}</span>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Mail className="h-5 w-5 text-gray-400" />
                      <span className="text-gray-600">{application.student.email}</span>
                    </div>
                    
                    {application.student.phone && (
                      <div className="flex items-center space-x-3">
                        <Phone className="h-5 w-5 text-gray-400" />
                        <span className="text-gray-600">{application.student.phone}</span>
                      </div>
                    )}
                    
                    {application.student.expectedStipend && (
                      <div className="flex items-center space-x-3">
                        <DollarSign className="h-5 w-5 text-gray-400" />
                        <span className="text-gray-600">
                          Expected: ₹{application.student.expectedStipend.toLocaleString()}/month
                        </span>
                      </div>
                    )}
                  </div>

                  {application.student.education && (
                    <div className="mt-4">
                      <h5 className="font-medium text-gray-900 mb-2">Education</h5>
                      <div className="text-gray-600 text-sm">
                        <p>{application.student.education.degree} in {application.student.education.branch}</p>
                        <p>{application.student.education.college}</p>
                        <p>Graduating: {application.student.education.year}</p>
                      </div>
                    </div>
                  )}

                  {application.student.skills && application.student.skills.length > 0 && (
                    <div className="mt-4">
                      <h5 className="font-medium text-gray-900 mb-2">Skills</h5>
                      <div className="flex flex-wrap gap-2">
                        {application.student.skills.map((skill, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  {application.status === 'pending' && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Actions</h4>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Feedback (required for rejection)
                          </label>
                          <textarea
                            value={feedback[application.id] || ''}
                            onChange={(e) => updateFeedback(application.id, e.target.value)}
                            placeholder="Provide feedback to help the student improve..."
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                            rows={4}
                          />
                        </div>
                        
                        <div className="flex space-x-3">
                          <button
                            onClick={() => handleAccept(application.id)}
                            className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                          >
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Accept
                          </button>
                          <button
                            onClick={() => handleReject(application.id)}
                            className="flex items-center px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                          >
                            <XCircle className="h-4 w-4 mr-2" />
                            Reject
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {application.feedback && (
                    <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                      <h5 className="font-medium text-gray-900 mb-2">Feedback Provided:</h5>
                      <p className="text-gray-700 text-sm">{application.feedback}</p>
                    </div>
                  )}

                  {application.student.resumeUrl && (
                    <div className="mt-4">
                      <button className="flex items-center px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors">
                        <FileText className="h-4 w-4 mr-2" />
                        View Resume
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Applications Yet</h3>
          <p className="text-gray-600">
            Applications will appear here once students start applying to your internships.
          </p>
        </div>
      )}
    </div>
  );
};

export default ApplicationManager;