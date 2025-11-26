'use client';

import Link from 'next/link';
import { Briefcase, Menu } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path 
    ? 'text-blue-600 font-semibold' 
    : 'text-gray-500 hover:text-gray-700';

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <Link href="/" className="flex items-center">
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <Briefcase className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900 tracking-tight">
                WorkForce<span className="text-blue-600">Pro</span>
              </span>
            </div>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className={`${isActive('/')} transition-colors`}>
              Home
            </Link>
            <Link href="/browse" className={`${isActive('/browse')} transition-colors`}>
              Find Workers
            </Link>
            <button onClick={() => alert("Admin Login")} className="text-gray-500 hover:text-gray-700">
              Admin Login
            </button>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm">
              Post a Job
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button className="text-gray-500 hover:text-gray-700">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}