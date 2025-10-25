'use client'

import React from 'react'
import Link from 'next/link'
import { Search, BookOpen, Users, Bell } from 'lucide-react'

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Discover Academic Excellence
          </h1>
          <p className="text-xl md:text-2xl text-primary-100 mb-8 max-w-3xl mx-auto">
            Search, explore, and stay updated with the latest scholarly articles across 
            various scientific disciplines. Your gateway to academic knowledge.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link
              href="/search"
              className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors duration-200 flex items-center space-x-2"
            >
              <Search className="h-5 w-5" />
              <span>Start Searching</span>
            </Link>
            <Link
              href="/browse"
              className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors duration-200 flex items-center space-x-2"
            >
              <BookOpen className="h-5 w-5" />
              <span>Browse Categories</span>
            </Link>
          </div>

          {/* Feature highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="bg-primary-500 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Advanced Search</h3>
              <p className="text-primary-200">
                Find papers by author, category, or keywords with our powerful search engine
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary-500 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Community Forum</h3>
              <p className="text-primary-200">
                Discuss articles, share insights, and connect with fellow researchers
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary-500 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Bell className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Smart Notifications</h3>
              <p className="text-primary-200">
                Get notified about new papers in your areas of interest
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
