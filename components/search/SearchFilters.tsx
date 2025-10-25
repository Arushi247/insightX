'use client'

import React from 'react'
import { User } from 'lucide-react'

interface SearchFiltersProps {
  author: string
  onAuthorChange: (author: string) => void
  onFiltersChange: () => void
}

export default function SearchFilters({ author, onAuthorChange, onFiltersChange }: SearchFiltersProps) {
  return (
    <div className="border-t pt-4 mt-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label htmlFor="author" className="block text-sm font-medium text-gray-700 mb-1">
            Author
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              id="author"
              type="text"
              value={author}
              onChange={(e) => onAuthorChange(e.target.value)}
              placeholder="Search by author name..."
              className="input-field pl-9 text-sm"
            />
          </div>
        </div>
        
        {/* Add more filters here as needed */}
        <div className="flex items-end">
          <button
            type="button"
            onClick={onFiltersChange}
            className="btn-secondary text-sm"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  )
}
