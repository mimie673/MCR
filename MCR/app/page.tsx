
"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from 'next/image';
import Link from 'next/link';
import { FiUsers, FiAward, FiBriefcase, FiStar, FiZap, FiTrendingUp, FiBarChart2 } from 'react-icons/fi';

const adImages = [
  '/IMG-20251125-WA0001.jpg',
  '/IMG-20251125-WA0002.jpg',
  '/IMG-20251125-WA0003.jpg',
  '/IMG-20251125-WA0004.jpg',
  '/IMG-20251125-WA0005.jpg',
  '/IMG-20251125-WA0006.jpg',
  '/IMG-20251125-WA0007.jpg',
  '/man.jpeg',
  '/woman.jpeg',
  '/vw.jpeg',
];

function AdSlideshow() {
  const [current, setCurrent] = useState(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % adImages.length);
    }, 5000); // Set to 5 seconds
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [current]);
  return (
    <div className="absolute inset-0 overflow-hidden">
      <Image
        src={adImages[current]}
        alt={`Ad ${current + 1}`}
        fill
        className="object-cover w-full h-full transition-all duration-700"
        priority
      />
      {/* Gradient overlay to keep text readable */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-500/60" />
      {/* Indicators */}
      <div className="absolute bottom-6 inset-x-0 flex justify-center gap-2 z-20">
        {adImages.map((_, idx) => (
          <div
            key={idx}
            className={`w-3 h-3 rounded-full ${idx === current ? 'bg-white' : 'bg-white/50'}`}
            aria-label={`Slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="bg-white text-gray-800">

      {/* Hero Section with Advertising Carousel */}
      <section className="relative h-[26rem] sm:h-[30rem] md:h-[32rem] text-white flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6">
        {/* Background slideshow */}
        <AdSlideshow />
        <div className="z-20 text-center mb-6 sm:mb-8 flex flex-col items-center max-w-2xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">Get Our Fleet Management Solution</h1>
          <p className="text-sm sm:text-base md:text-xl mt-3">Business solution for luxury car rentals in Zomba</p>
          <a 
            href="#contact" 
            className="mt-5 sm:mt-6 bg-white text-blue-800 px-4 sm:px-6 py-2 sm:py-3 rounded-md font-semibold text-sm sm:text-base hover:bg-blue-50 transition-colors"
          >
            Contact Now
          </a>
        </div>
      </section>

      {/* Success Section */}
      <section className="py-10 sm:py-14 md:py-16 px-4 sm:px-6 md:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">The Success of Our Solution</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-blue-500 mb-3 flex justify-center">
              <FiUsers size={40} />
            </div>
            <h3 className="font-semibold">Fleet Consulting</h3>
            <p>With our solution since 2020</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-blue-500 mb-3 flex justify-center">
              <FiAward size={40} />
            </div>
            <h3 className="font-semibold">Leadership in Rentals</h3>
            <p>With our solution since 2021</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-blue-500 mb-3 flex justify-center">
              <FiBriefcase size={40} />
            </div>
            <h3 className="font-semibold">Solution Business</h3>
            <p>With our solution since 2022</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-blue-500 mb-3 flex justify-center">
              <FiStar size={40} />
            </div>
            <h3 className="font-semibold">Business Awards</h3>
            <p>With our solution since 2023</p>
          </div>
        </div>
      </section>

      {/* Feature Section with Image */}
      <section className="py-10 sm:py-14 md:py-16 px-4 sm:px-6 md:px-8 bg-gray-100 flex flex-col md:flex-row items-center gap-8 md:gap-10">
        <div className="w-full md:w-1/2">
          <Image src="/Goodbye to Public Transport.jpg" alt="Goodbye to Public Transport" width={600} height={400} className="rounded-lg w-full h-auto" /> {/* Use provided goodbye poster */}
        </div>
        <div className="w-full md:w-1/2 md:pl-8 mt-4 md:mt-0">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">System Solution Design</h2>
          <p>Every solution fueled by our fleet management has been ahead of its time.</p>
          <div className="mt-4 bg-blue-800 text-white p-4 rounded-lg">
            <p>29,000 Customers with our Services (Lets Start)</p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-10 sm:py-14 md:py-16 px-4 sm:px-6 md:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">We Kinds of Services Business</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-blue-500 mb-3 flex justify-center">
              <FiZap size={40} />
            </div>
            <h3 className="font-semibold">Fleet Solution in Growth</h3>
            <p>We provide standard church of premium used cars in Agency & Star Hub.</p>
            <a href="/dashboard" className="mt-4 text-blue-600 hover:underline inline-flex items-center">Read More <span className="ml-1">→</span></a>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-blue-500 mb-3 flex justify-center">
              <FiTrendingUp size={40} />
            </div>
            <h3 className="font-semibold">Solution in High Business</h3>
            <p>We provide standard claims of premium used cars in Agency & Star Hub.</p>
            <a href="/forms/trip-sheet" className="mt-4 text-blue-600 hover:underline inline-flex items-center">Read More <span className="ml-1">→</span></a>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-blue-500 mb-3 flex justify-center">
              <FiBarChart2 size={40} />
            </div>
            <h3 className="font-semibold">Marketing Solution</h3>
            <p>We provide standard of premium used cars in Agency & Star Hub.</p>
            <a href="/dashboard" className="mt-4 text-blue-600 hover:underline inline-flex items-center">Read More <span className="ml-1">→</span></a>
          </div>
        </div>
      </section>

      
    </div>
  );
}