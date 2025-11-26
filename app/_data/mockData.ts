import { Worker } from '../_types';

export const MOCK_WORKERS: Worker[] = [
  {
    id: '1',
    firstName: 'Ahmed',
    lastName: 'Hassan',
    email: 'ahmed.h@example.com',
    phone: '+201234567890',
    city: 'Cairo',
    country: 'Egypt',
    gender: 'Male',
    skills: ['Plumbing', 'Electrical', 'Construction'],
    experience: 5,
    education: 'Technical Institute Diploma',
    languages: ['Arabic', 'English'],
    availability: 'Available',
    featured: true,
    bio: 'Certified professional with extensive experience in residential and commercial plumbing systems.',
    salaryExpectation: 1500,
    images: {
      normal: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      standing: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    createdAt: '2023-10-01T10:00:00Z'
  },
  {
    id: '2',
    firstName: 'Sarah',
    lastName: 'Jenkins',
    email: 'sarah.j@example.com',
    phone: '+447700900123',
    city: 'London',
    country: 'UK',
    gender: 'Female',
    skills: ['Carpentry', 'Design', 'AutoCAD'],
    experience: 8,
    education: 'BSc Architecture',
    languages: ['English', 'French'],
    availability: 'Contract Only',
    featured: true,
    bio: 'Specialist in custom cabinetry and sustainable wood design.',
    salaryExpectation: 2800,
    images: {
      normal: 'http://images.unsplash.com/photo-1746825223720-fef44ab80fbb?q=80&w=327&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      standing: 'http://images.unsplash.com/photo-1746825223720-fef44ab80fbb?q=80&w=327&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    createdAt: '2023-10-05T14:30:00Z'
  }
];