'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { FiHome, FiGrid, FiMenu, FiChevronDown, FiFileText, FiDroplet, FiTool, FiCheckSquare, FiAlertTriangle, FiTruck } from 'react-icons/fi';

export default function Nav() {
  const pathname = usePathname();
  
  return (
    <nav className="w-full bg-blue-800 text-white flex flex-nowrap items-center px-3 sm:px-4 md:px-6 py-2 sm:py-3 shadow-md sticky top-0 left-0 z-50 justify-between gap-1 sm:gap-2">
      <Link href="/" className="flex items-center flex-shrink-0 hover:opacity-90 transition-opacity">
        <Image 
          src="/Logo.jpg" 
          alt="MCR Fleet Logo" 
          width={36} 
          height={36} 
          className="mr-2 rounded-full bg-white" 
          priority 
        />
        <span className="text-sm sm:text-base md:text-lg font-bold ml-2">MCR Fleet</span>
      </Link>
      
      <div className="flex flex-nowrap items-center ml-2 sm:ml-4 md:ml-8 gap-1 sm:gap-3 text-[11px] sm:text-sm md:text-base justify-end">
        <Link 
          href="/" 
          className={`mx-1 px-3 py-1.5 rounded transition-colors whitespace-nowrap flex items-center ${
            pathname === '/' ? 'bg-blue-700' : 'hover:bg-blue-700'
          }`}
        >
          <FiHome className="mr-1.5" />
          <span>Home</span>
        </Link>
        <Link 
          href="/dashboard" 
          className={`mx-1 px-3 py-1.5 rounded transition-colors whitespace-nowrap flex items-center ${
            pathname?.startsWith('/dashboard') ? 'bg-blue-700' : 'hover:bg-blue-700'
          }`}
        >
          <FiGrid className="mr-1.5" />
          <span>Dashboard</span>
        </Link>
        
        {/* Forms dropdown */}
        <div className={`relative group mx-1 ${
          pathname?.startsWith('/forms') ? 'bg-blue-700 rounded' : ''
        }`}>
          <button
            type="button"
            className={`flex items-center gap-1 px-3 py-1.5 rounded transition-colors whitespace-nowrap text-[11px] sm:text-sm md:text-base ${
              pathname?.startsWith('/forms') ? 'bg-blue-700' : 'hover:bg-blue-700'
            }`}
          >
            <FiFileText className="mr-1.5" />
            <span className="font-semibold">Forms</span>
            <FiChevronDown className="ml-0.5" size={14} />
          </button>
          
          <div className="absolute right-0 mt-1 hidden min-w-[260px] bg-white text-gray-800 rounded-md shadow-xl group-hover:block border border-gray-100 overflow-hidden">
            <div className="flex flex-col py-1 text-sm">
              <Link href="/forms/handover-return" className="px-4 py-2.5 hover:bg-gray-50 whitespace-nowrap flex items-center">
                <FiFileText className="mr-2.5 text-blue-600" />
                <span>Handover/Return</span>
              </Link>
              <Link href="/forms/trip-sheet" className="px-4 py-2.5 hover:bg-gray-50 whitespace-nowrap flex items-center">
                <FiFileText className="mr-2.5 text-blue-600" />
                <span>Trip Sheet</span>
              </Link>
              <Link href="/forms/fuel-log" className="px-4 py-2.5 hover:bg-gray-50 whitespace-nowrap flex items-center">
                <FiDroplet className="mr-2.5 text-blue-600" />
                <span>Fuel Log</span>
              </Link>
              <Link href="/forms/maintenance-log" className="px-4 py-2.5 hover:bg-gray-50 whitespace-nowrap flex items-center">
                <FiTool className="mr-2.5 text-blue-600" />
                <span>Maintenance Log</span>
              </Link>
              <Link href="/forms/inspection-checklist" className="px-4 py-2.5 hover:bg-gray-50 whitespace-nowrap flex items-center">
                <FiCheckSquare className="mr-2.5 text-blue-600" />
                <span>Inspection Checklist</span>
              </Link>
              <Link href="/forms/accident-report" className="px-4 py-2.5 hover:bg-gray-50 whitespace-nowrap flex items-center">
                <FiAlertTriangle className="mr-2.5 text-blue-600" />
                <span>Accident Report</span>
              </Link>
              <Link href="/forms/replacement-disposal" className="px-4 py-2.5 hover:bg-gray-50 whitespace-nowrap flex items-center">
                <FiTruck className="mr-2.5 text-blue-600" />
                <span>Replacement/Disposal</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
