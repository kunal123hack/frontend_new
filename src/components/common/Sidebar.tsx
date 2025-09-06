import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  User, 
  BookOpen, 
  FileText, 
  Users, 
  PlusCircle,
  Award
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Sidebar: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();

  const studentMenuItems = [
    { icon: Home, label: 'Dashboard', path: '/student/dashboard' },
    { icon: User, label: 'Profile', path: '/student/profile' },
    { icon: BookOpen, label: 'Internships', path: '/student/internships' },
    { icon: FileText, label: 'My Applications', path: '/student/applications' },
    { icon: Award, label: 'AI Tests', path: '/student/tests' },
  ];

  const adminMenuItems = [
    { icon: Home, label: 'Dashboard', path: '/admin/dashboard' },
    { icon: PlusCircle, label: 'Post Internship', path: '/admin/post' },
    { icon: BookOpen, label: 'My Internships', path: '/admin/internships' },
    { icon: Users, label: 'Applications', path: '/admin/applications' },
  ];

  const menuItems = user?.type === 'student' ? studentMenuItems : adminMenuItems;

  return (
    <div className="bg-white h-full shadow-lg">
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-800 mb-6">
          {user?.type === 'student' ? 'Student Portal' : 'Admin Portal'}
        </h2>
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;