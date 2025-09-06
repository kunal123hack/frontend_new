import React, { createContext, useContext, useState } from 'react';
import { Internship, Application } from '../types';

interface DataContextType {
  internships: Internship[];
  applications: Application[];
  addInternship: (internship: Omit<Internship, 'id' | 'postedAt'>) => void;
  addApplication: (application: Omit<Application, 'id' | 'appliedAt'>) => void;
  updateApplicationStatus: (id: string, status: 'accepted' | 'rejected', feedback?: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [internships, setInternships] = useState<Internship[]>([
    {
      id: '1',
      title: 'Frontend Developer Intern',
      companyName: 'TechCorp',
      stipend: 15000,
      duration: '3 months',
      location: 'Bangalore',
      requiredSkills: ['React', 'JavaScript', 'CSS'],
      description: 'Work on cutting-edge web applications using React and modern JavaScript.',
      postedBy: 'admin1',
      postedAt: new Date(),
    },
    {
      id: '2',
      title: 'Backend Developer Intern',
      companyName: 'DataSoft',
      stipend: 18000,
      duration: '6 months',
      location: 'Hyderabad',
      requiredSkills: ['Node.js', 'Python', 'Database'],
      description: 'Develop scalable backend systems and APIs.',
      postedBy: 'admin2',
      postedAt: new Date(),
    },
  ]);

  const [applications, setApplications] = useState<Application[]>([]);

  const addInternship = (internshipData: Omit<Internship, 'id' | 'postedAt'>) => {
    const newInternship: Internship = {
      ...internshipData,
      id: Math.random().toString(36).substr(2, 9),
      postedAt: new Date(),
    };
    setInternships(prev => [...prev, newInternship]);
  };

  const addApplication = (applicationData: Omit<Application, 'id' | 'appliedAt'>) => {
    const newApplication: Application = {
      ...applicationData,
      id: Math.random().toString(36).substr(2, 9),
      appliedAt: new Date(),
    };
    setApplications(prev => [...prev, newApplication]);
  };

  const updateApplicationStatus = (id: string, status: 'accepted' | 'rejected', feedback?: string) => {
    setApplications(prev =>
      prev.map(app =>
        app.id === id ? { ...app, status, feedback } : app
      )
    );
  };

  return (
    <DataContext.Provider value={{
      internships,
      applications,
      addInternship,
      addApplication,
      updateApplicationStatus,
    }}>
      {children}
    </DataContext.Provider>
  );
};