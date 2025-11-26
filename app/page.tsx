'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { MOCK_WORKERS } from './_data/mockData';
import Hero from './_components/Hero';
import WorkerCard from './_components/WorkerCard';
import WorkerProfile from './_components/WorkerProfile';
import { Worker } from './_types';
import InquiryForm from './_components/InquiryForm';

export default function Home() {
  const [selectedWorker, setSelectedWorker] = useState<Worker | null>(null);
  const [inquiryWorker, setInquiryWorker] = useState<Worker | null>(null);

  const featuredWorkers = MOCK_WORKERS.filter(w => w.featured);

  return (
    <div className="animate-in fade-in duration-500">
      <Hero />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-end mb-8">
          <div>
              <h2 className="text-3xl font-bold text-gray-900">Featured Professionals</h2>
              <p className="mt-2 text-gray-600">Top rated workers ready for your next project.</p>
          </div>
          <Link 
            href="/browse"
            className="hidden sm:flex items-center gap-1 text-blue-600 font-semibold hover:text-blue-800"
          >
            View All <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredWorkers.map(worker => (
            <WorkerCard 
              key={worker.id} 
              worker={worker} 
              onViewProfile={() => setSelectedWorker(worker)} 
            />
          ))}
        </div>
      </div>

      {/* Modals */}
      {selectedWorker && (
        <WorkerProfile
          worker={selectedWorker} 
          onClose={() => setSelectedWorker(null)}
          onInquiry={(w) => {
            setSelectedWorker(null);
            setInquiryWorker(w);
          }}
        />
      )}

      {inquiryWorker && (
        <InquiryForm 
          worker={inquiryWorker}
          onClose={() => setInquiryWorker(null)}
        />
      )}
    </div>
  );
}