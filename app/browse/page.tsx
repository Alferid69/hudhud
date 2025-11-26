'use client';

import { useState, useMemo } from 'react';
import { Filter, Search } from 'lucide-react';

import WorkerCard from '../_components/WorkerCard';
import WorkerProfile from '../_components/WorkerProfile';
import InquiryForm from '../_components/InquiryForm';
import { MOCK_WORKERS } from '../_data/mockData';
import { Worker } from '../_types';

export default function BrowsePage() {
  const [selectedWorker, setSelectedWorker] = useState<Worker | null>(null);
  const [inquiryWorker, setInquiryWorker] = useState<Worker | null>(null);
  
  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCity, setFilterCity] = useState('');
  const [filterAvailability, setFilterAvailability] = useState('');

  const uniqueCities = [...new Set(MOCK_WORKERS.map(w => w.city))];

  const filteredWorkers = useMemo(() => {
    return MOCK_WORKERS.filter(worker => {
      const matchesSearch = 
        worker.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        worker.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        worker.skills.some((skill: string) => skill.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesCity = filterCity ? worker.city === filterCity : true;
      const matchesAvail = filterAvailability ? worker.availability === filterAvailability : true;

      return matchesSearch && matchesCity && matchesAvail;
    });
  }, [searchQuery, filterCity, filterAvailability]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in slide-in-from-bottom-2 duration-500">
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar Filters */}
        <div className="w-full lg:w-64 flex-shrink-0 space-y-6">
          <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center gap-2 mb-4 text-gray-900 font-bold">
              <Filter className="h-5 w-5" /> Filters
            </div>
            
            {/* Search Input */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Name, Skill..."
                  className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-md text-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Search className="h-4 w-4 text-gray-400 absolute left-3 top-2.5" />
              </div>
            </div>
            
            {/* City Filter */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <select 
                className="w-full border border-gray-300 rounded-md py-2 px-3 text-sm focus:ring-blue-500 focus:border-blue-500"
                value={filterCity}
                onChange={(e) => setFilterCity(e.target.value)}
              >
                <option value="">All Locations</option>
                {uniqueCities.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>

            {/* Availability Filter */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Availability</label>
              <div className="space-y-2">
                {['Available', 'Busy', 'Contract Only'].map(status => (
                  <label key={status} className="flex items-center">
                    <input
                      type="radio"
                      name="availability"
                      checked={filterAvailability === status}
                      onChange={() => setFilterAvailability(status)}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                    />
                    <span className="ml-2 text-sm text-gray-600">{status}</span>
                  </label>
                ))}
                <label className="flex items-center">
                    <input
                      type="radio"
                      name="availability"
                      checked={filterAvailability === ''}
                      onChange={() => setFilterAvailability('')}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                    />
                    <span className="ml-2 text-sm text-gray-600">Any</span>
                  </label>
              </div>
            </div>
            
            <button 
              onClick={() => {
                setFilterCity('');
                setFilterAvailability('');
                setSearchQuery('');
              }}
              className="w-full py-2 text-sm text-gray-600 hover:text-gray-900 border border-gray-300 rounded-md"
            >
              Reset Filters
            </button>
          </div>
        </div>

        {/* Main Grid */}
        <div className="flex-1">
          <div className="mb-6 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">
              {filteredWorkers.length} results found
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredWorkers.map(worker => (
              <WorkerCard 
                key={worker.id} 
                worker={worker} 
                onViewProfile={() => setSelectedWorker(worker)} 
              />
            ))}
          </div>
        </div>
      </div>

      {/* Modals Reuse */}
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
        <InquiryForm worker={inquiryWorker} onClose={() => setInquiryWorker(null)} />
      )}
    </div>
  );
}