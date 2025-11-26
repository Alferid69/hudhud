export interface WorkerImages {
  normal: string;
  standing: string;
}

export interface Worker {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  country: string;
  gender: string;
  skills: string[];
  experience: number;
  education: string;
  languages: string[];
  availability: 'Available' | 'Busy' | 'Contract Only' | string;
  featured: boolean;
  bio: string;
  salaryExpectation: number;
  images: WorkerImages;
  createdAt: string;
}

export interface InquiryFormData {
  hirerName: string;
  email: string;
  message: string;
}
