import React from 'react';
import { Award, Brain, Target, TrendingUp } from 'lucide-react';

const AITestSection: React.FC = () => {
  const testCategories = [
    {
      title: 'Technical Skills',
      description: 'Assess your programming and technical knowledge',
      icon: Brain,
      color: 'blue',
      tests: ['JavaScript Fundamentals', 'React.js Concepts', 'Database Design']
    },
    {
      title: 'Problem Solving',
      description: 'Test your analytical and logical thinking abilities',
      icon: Target,
      color: 'green',
      tests: ['Algorithm Challenges', 'System Design', 'Data Structures']
    },
    {
      title: 'Soft Skills',
      description: 'Evaluate communication and teamwork capabilities',
      icon: TrendingUp,
      color: 'purple',
      tests: ['Communication Skills', 'Leadership Assessment', 'Team Collaboration']
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">AI-Powered Skill Assessments</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Enhance your profile with comprehensive skill assessments. Get detailed feedback 
          and recommendations to improve your chances of getting selected.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testCategories.map((category) => {
          const Icon = category.icon;
          return (
            <div key={category.title} className="bg-white rounded-lg shadow-md p-6">
              <div className={`w-12 h-12 bg-${category.color}-100 rounded-lg flex items-center justify-center mb-4`}>
                <Icon className={`h-6 w-6 text-${category.color}-600`} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{category.title}</h3>
              <p className="text-gray-600 mb-4">{category.description}</p>
              
              <div className="space-y-2 mb-4">
                {category.tests.map((test, index) => (
                  <div key={index} className="text-sm text-gray-500">
                    • {test}
                  </div>
                ))}
              </div>

              <button className={`w-full py-2 px-4 bg-${category.color}-600 text-white rounded-lg hover:bg-${category.color}-700 transition-colors`}>
                Start Assessment
              </button>
            </div>
          );
        })}
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-8">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Coming Soon: AI Interview Prep</h3>
            <p className="text-gray-600">
              Practice with AI-powered mock interviews tailored to your target internships.
            </p>
          </div>
          <Award className="h-12 w-12 text-blue-600" />
        </div>
      </div>
    </div>
  );
};

export default AITestSection;