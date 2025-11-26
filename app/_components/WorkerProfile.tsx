'use client';

import { X, MapPin, Briefcase, DollarSign, Mail, User, CheckCircle, GraduationCap, Globe } from 'lucide-react';
import { Worker } from '../_types';

interface WorkerProfileProps {
  worker: Worker | null;
  onClose: () => void;
  onInquiry: (worker: Worker) => void;
}

export default function WorkerProfile({ worker, onClose, onInquiry }: WorkerProfileProps) {
  if (!worker) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={onClose}></div>
        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        <div className="relative inline-block align-bottom bg-white rounded-xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
          {/* Header Image */}
          <div className="h-48 bg-blue-600 relative">
             <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
             <button onClick={onClose} className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 rounded-full p-2 text-white transition-colors">
               <X className="h-6 w-6" />
             </button>
          </div>

          <div className="px-6 sm:px-10 pb-10">
            {/* Profile Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-end -mt-16 mb-8 gap-6">
              <div className="relative">
                <img 
                  src={worker.images.normal} 
                  alt={worker.firstName} 
                  className="w-32 h-32 sm:w-40 sm:h-40 rounded-xl border-4 border-white shadow-md object-cover"
                />
                <div className={`absolute bottom-2 right-2 h-5 w-5 rounded-full border-2 border-white ${
                  worker.availability === 'Available' ? 'bg-green-500' : 'bg-red-500'
                }`} title={worker.availability}></div>
              </div>
              
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-gray-900 mb-1">{worker.firstName} {worker.lastName}</h2>
                <div className="flex flex-wrap items-center gap-4 text-gray-600 text-sm">
                  <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {worker.city}, {worker.country}</span>
                  <span className="flex items-center gap-1"><Briefcase className="h-4 w-4" /> {worker.experience} Years Exp.</span>
                  <span className="flex items-center gap-1"><DollarSign className="h-4 w-4" /> ${worker.salaryExpectation}/mo (Expected)</span>
                </div>
              </div>
              
              <button 
                onClick={() => onInquiry(worker)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold shadow-md transition-transform active:scale-95 flex items-center gap-2"
              >
                <Mail className="h-5 w-5" /> Contact Worker
              </button>
            </div>

            {/* Grid Layout for Details */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column: Bio, Skills, Education */}
              <div className="lg:col-span-2 space-y-8">
                <section>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <User className="h-5 w-5 text-blue-600" /> About
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{worker.bio}</p>
                </section>

                <section>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-blue-600" /> Skills
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {worker.skills.map((skill, idx) => (
                      <span key={idx} className="bg-gray-100 text-gray-800 px-3 py-1.5 rounded-lg text-sm font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </section>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <section>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <GraduationCap className="h-5 w-5 text-blue-600" /> Education
                    </h3>
                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                      <p className="font-semibold text-gray-900">{worker.education}</p>
                      <p className="text-sm text-gray-500">Completed Degree/Certificate</p>
                    </div>
                  </section>
                  
                  <section>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <Globe className="h-5 w-5 text-blue-600" /> Languages
                    </h3>
                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                       <div className="flex flex-wrap gap-2">
                        {worker.languages.map((lang, idx) => (
                          <span key={idx} className="text-gray-700 font-medium bg-white border px-2 py-1 rounded shadow-sm text-sm">
                            {lang}
                          </span>
                        ))}
                       </div>
                    </div>
                  </section>
                </div>
              </div>

              {/* Right Column: Full Body Photo, Additional Info */}
              <div className="space-y-6">
                 <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                    <h4 className="font-semibold text-gray-900 mb-3">Full Profile Photo</h4>
                    <div className="aspect-[3/4] rounded-lg overflow-hidden bg-gray-200">
                       <img 
                         src={worker.images.standing} 
                         alt="Standing shot" 
                         className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                       />
                    </div>
                 </div>

                 <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">
                    <h4 className="font-semibold text-blue-900 mb-2">Availability Status</h4>
                    <p className="text-sm text-blue-800 mb-4">
                      {worker.firstName} is currently marked as <strong>{worker.availability}</strong>. 
                      {worker.availability === 'Available' 
                        ? ' They are ready to start immediately.'
                        : ' You can still inquire about future projects.'}
                    </p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}