'use client';

import { Star, Briefcase, ChevronRight } from 'lucide-react';
import { Worker } from '../_types';

interface WorkerCardProps {
  worker: Worker;
  onViewProfile: (worker: Worker) => void;
}

export default function WorkerCard({ worker, onViewProfile }: WorkerCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-300 flex flex-col h-full">
      <div className="relative h-48 bg-gray-100">
        <img 
          src={worker.images.normal} 
          alt={`${worker.firstName} ${worker.lastName}`}
          className="w-full h-full object-cover"
        />
        {worker.featured && (
          <div className="absolute top-3 right-3 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 shadow-sm">
            <Star className="h-3 w-3 fill-current" /> Featured
          </div>
        )}
        <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-semibold text-gray-700 shadow-sm">
          {worker.city}, {worker.country}
        </div>
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-900">{worker.firstName} {worker.lastName}</h3>
          <span className={`text-xs px-2 py-1 rounded-full font-medium ${
            worker.availability === 'Available' ? 'bg-green-100 text-green-800' :
            worker.availability === 'Busy' ? 'bg-red-100 text-red-800' :
            'bg-orange-100 text-orange-800'
          }`}>
            {worker.availability}
          </span>
        </div>
        
        <div className="mb-4 flex-1">
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">{worker.bio}</p>
          <div className="flex flex-wrap gap-1.5">
            {worker.skills.slice(0, 3).map((skill, idx) => (
              <span key={idx} className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded border border-blue-100">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
          <div className="text-sm text-gray-500 flex items-center gap-1">
            <Briefcase className="h-4 w-4" /> {worker.experience} Years
          </div>
          <button 
            onClick={() => onViewProfile(worker)}
            className="text-blue-600 hover:text-blue-800 text-sm font-semibold flex items-center gap-1"
          >
            View Profile <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}