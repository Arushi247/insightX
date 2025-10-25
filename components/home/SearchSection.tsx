'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, Filter } from 'lucide-react'

export default function SearchSection() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const searchParams = new URLSearchParams()
    if (query) searchParams.set('q', query)
    if (category) searchParams.set('category', category)
    
    router.push(`/search?${searchParams.toString()}`)
  }

  const popularSearches = [
    'machine learning',
    'quantum computing',
    'artificial intelligence',
    'climate change',
    'cryptocurrency',
    'neuroscience'
  ]

  const categories = [
    { value: 'cs.AI', label: 'Artificial Intelligence' },
    { value: 'cs.LG', label: 'Machine Learning' },
    { value: 'cs.CV', label: 'Computer Vision' },
    { value: 'math.AG', label: 'Algebraic Geometry' },
    { value: 'physics.quant-ph', label: 'Quantum Physics' },
    { value: 'q-bio.NC', label: 'Neuroscience' }
  ]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Search Scholarly Articles
          </h2>
          <p className="text-lg text-gray-600">
            Find the latest research papers across all scientific disciplines
          </p>
        </div>

        <form onSubmit={handleSearch} className="mb-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search for papers, authors, or keywords..."
                    className="input-field pl-10"
                  />
                </div>
              </div>
              
              <div className="md:w-64">
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="input-field pl-10 appearance-none"
                  >
                    <option value="">All Categories</option>
                    {categories.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              
              <button
                type="submit"
                className="btn-primary whitespace-nowrap"
              >
                Search
              </button>
            </div>
          </div>
        </form>

        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Popular Searches</h3>
          <div className="flex flex-wrap gap-2">
            {popularSearches.map((search) => (
              <button
                key={search}
                onClick={() => {
                  setQuery(search)
                  handleSearch(new Event('submit') as any)
                }}
                className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full text-sm transition-colors"
              >
                {search}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
