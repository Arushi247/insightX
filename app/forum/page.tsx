'use client'

import React, { useState } from 'react'
import { useAuth } from '@/components/providers/AuthProvider'
import { MessageSquare, Plus, Search, Filter } from 'lucide-react'
import { format } from 'date-fns'

export default function ForumPage() {
  const { user } = useAuth()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  // Mock data for demonstration
  const discussions = [
    {
      id: 1,
      title: 'Understanding the implications of recent advances in quantum computing',
      author: 'Dr. Sarah Chen',
      category: 'Quantum Computing',
      replies: 12,
      lastActivity: new Date('2024-01-15T10:30:00Z'),
      articleId: '2401.12345',
      articleTitle: 'Quantum Error Correction in Noisy Intermediate-Scale Quantum Devices'
    },
    {
      id: 2,
      title: 'Discussion on the reproducibility crisis in machine learning research',
      author: 'Prof. Michael Rodriguez',
      category: 'Machine Learning',
      replies: 8,
      lastActivity: new Date('2024-01-14T15:45:00Z'),
      articleId: '2401.12346',
      articleTitle: 'Reproducible Machine Learning: Challenges and Solutions'
    },
    {
      id: 3,
      title: 'Climate change modeling: New approaches and limitations',
      author: 'Dr. Emily Watson',
      category: 'Climate Science',
      replies: 15,
      lastActivity: new Date('2024-01-13T09:20:00Z'),
      articleId: '2401.12347',
      articleTitle: 'Advanced Climate Models for Long-term Predictions'
    }
  ]

  const categories = ['all', 'Quantum Computing', 'Machine Learning', 'Climate Science', 'Neuroscience', 'Physics']

  const filteredDiscussions = discussions.filter(discussion => {
    const matchesSearch = discussion.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         discussion.articleTitle.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || discussion.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Discussion Forum</h1>
              <p className="text-lg text-gray-600">
                Engage with the academic community and discuss research papers
              </p>
            </div>
            {user && (
              <button className="btn-primary flex items-center">
                <Plus className="h-4 w-4 mr-2" />
                Start Discussion
              </button>
            )}
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search discussions..."
                  className="input-field pl-10"
                />
              </div>
            </div>
            
            <div className="md:w-64">
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="input-field pl-10 appearance-none"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category === 'all' ? 'All Categories' : category}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Discussions List */}
        <div className="space-y-4">
          {filteredDiscussions.map((discussion) => (
            <DiscussionCard key={discussion.id} discussion={discussion} />
          ))}
        </div>

        {filteredDiscussions.length === 0 && (
          <div className="text-center py-12">
            <MessageSquare className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No discussions found
            </h3>
            <p className="text-gray-600">
              Try adjusting your search terms or start a new discussion.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

function DiscussionCard({ discussion }: { discussion: any }) {
  const formatDate = (date: Date) => {
    return format(date, 'MMM dd, yyyy \'at\' h:mm a')
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow">
      <div className="flex flex-col lg:flex-row lg:items-start gap-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            <a
              href={`/forum/discussion/${discussion.id}`}
              className="hover:text-primary-600 transition-colors"
            >
              {discussion.title}
            </a>
          </h3>
          
          <div className="flex items-center text-sm text-gray-600 mb-2">
            <span className="font-medium">{discussion.author}</span>
            <span className="mx-2">•</span>
            <span>{discussion.category}</span>
          </div>

          <div className="bg-gray-50 rounded-lg p-3 mb-4">
            <p className="text-sm text-gray-600 mb-1">Related Article:</p>
            <a
              href={`/article/${discussion.articleId}`}
              className="text-primary-600 hover:text-primary-700 font-medium text-sm"
            >
              {discussion.articleTitle}
            </a>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center text-sm text-gray-500">
              <MessageSquare className="h-4 w-4 mr-1" />
              <span>{discussion.replies} replies</span>
              <span className="mx-2">•</span>
              <span>Last activity: {formatDate(discussion.lastActivity)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
