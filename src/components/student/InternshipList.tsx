import React from 'react';
import { useData } from '../../context/DataContext';
import InternshipCard from './InternshipCard';
import { Search, Filter } from 'lucide-react';

const InternshipList: React.FC = () => {
  const { internships } = useData();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Available Internships</h2>
        <div className="flex space-x-4">
          <div className="relative">
            <Search className="h-5 w-5 text-gray-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search internships..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            <Filter className="h-4 w-4" />
            <span>Filters</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {internships.map((internship) => (
          <InternshipCard key={internship.id} internship={internship} />
        ))}
      </div>

      {internships.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No internships available at the moment.</p>
        </div>
      )}
    </div>
  );
};

export default InternshipList;