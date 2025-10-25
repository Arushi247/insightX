'use client'

import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { ArxivArticle } from '@/lib/arxiv'
import { format } from 'date-fns'
import { ExternalLink, Calendar, User, ChevronLeft, ChevronRight } from 'lucide-react'

interface SearchResultsProps {
  data: any
  isLoading: boolean
  error: any
  currentPage: number
  onPageChange: (page: number) => void
}

export default function SearchResults({ data, isLoading, error, currentPage, onPageChange }: SearchResultsProps) {
  if (isLoading) {
    return (
      <div className="space-y-6">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="card animate-pulse">
            <div className="h-6 bg-gray-200 rounded mb-3"></div>
            <div className="h-4 bg-gray-200 rounded mb-2 w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded mb-4 w-1/2"></div>
            <div className="space-y-2">
              <div className="h-3 bg-gray-200 rounded"></div>
              <div className="h-3 bg-gray-200 rounded"></div>
              <div className="h-3 bg-gray-200 rounded w-2/3"></div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="card text-center py-12">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Search Error
        </h3>
        <p className="text-gray-600">
          Unable to load search results. Please try again later.
        </p>
      </div>
    )
  }

  if (!data || data.articles.length === 0) {
    return (
      <div className="card text-center py-12">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          No Results Found
        </h3>
        <p className="text-gray-600">
          Try adjusting your search terms or filters to find more articles.
        </p>
      </div>
    )
  }

  const { articles, totalResults, itemsPerPage } = data
  const totalPages = Math.ceil(totalResults / itemsPerPage)

  return (
    <div>
      {/* Results Header */}
      <div className="mb-6">
        <p className="text-gray-600">
          Found {totalResults.toLocaleString()} results
          {totalResults > itemsPerPage && (
            <span className="ml-2">
              (showing {currentPage * itemsPerPage + 1}-{Math.min((currentPage + 1) * itemsPerPage, totalResults)})
            </span>
          )}
        </p>
      </div>

      {/* Articles List */}
      <div className="space-y-6 mb-8">
        {articles.map((article: ArxivArticle) => (
          <ArticleResult key={article.id} article={article} />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center space-x-2">
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 0}
            className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </button>
          
          <div className="flex space-x-1">
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const pageNum = Math.max(0, Math.min(totalPages - 5, currentPage - 2)) + i
              if (pageNum >= totalPages) return null
              
              return (
                <button
                  key={pageNum}
                  onClick={() => onPageChange(pageNum)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    pageNum === currentPage
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {pageNum + 1}
                </button>
              )
            })}
          </div>
          
          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage >= totalPages - 1}
            className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  )
}

function ArticleResult({ article }: { article: ArxivArticle }) {
  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'MMM dd, yyyy')
    } catch {
      return dateString
    }
  }

  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text
    return text.substring(0, maxLength) + '...'
  }

  return (
    <div className="card hover:shadow-md transition-shadow">
      <div className="flex flex-col lg:flex-row lg:items-start gap-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            <a
              href={`/article/${article.id}`}
              className="hover:text-primary-600 transition-colors"
            >
              {article.title}
            </a>
          </h3>
          
          <div className="flex items-center text-sm text-gray-600 mb-2">
            <User className="h-4 w-4 mr-1 flex-shrink-0" />
            <span className="line-clamp-1">
              {article.authors.slice(0, 3).join(', ')}
              {article.authors.length > 3 && ` +${article.authors.length - 3} more`}
            </span>
          </div>

          <p className="text-gray-600 text-sm mb-4">
            {truncateText(article.abstract, 300)}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-1" />
              <span>Published: {formatDate(article.published)}</span>
            </div>
            
            {article.updated !== article.published && (
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-1" />
                <span>Updated: {formatDate(article.updated)}</span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            {article.categories.slice(0, 3).map((category) => (
              <span
                key={category}
                className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
              >
                {category}
              </span>
            ))}
            {article.categories.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                +{article.categories.length - 3} more
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2 lg:w-48">
          <a
            href={article.links.pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-center text-sm flex items-center justify-center"
          >
            <ExternalLink className="h-4 w-4 mr-1" />
            View PDF
          </a>
          <a
            href={article.links.abs}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary text-center text-sm"
          >
            View Abstract
          </a>
          <a
            href={`/article/${article.id}`}
            className="btn-secondary text-center text-sm"
          >
            View Details
          </a>
        </div>
      </div>
    </div>
  )
}
