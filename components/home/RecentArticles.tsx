'use client'

import React, { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { searchArxiv, ArxivArticle } from '@/lib/arxiv'
import { format } from 'date-fns'
import { ExternalLink, Calendar, User } from 'lucide-react'

export default function RecentArticles() {
  const { data, isLoading, error } = useQuery(
    'recent-articles',
    () => searchArxiv({ maxResults: 6, sortBy: 'submittedDate' }),
    {
      staleTime: 10 * 60 * 1000, // 10 minutes
    }
  )

  if (isLoading) {
    return (
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Recent Articles
            </h2>
            <p className="text-lg text-gray-600">
              Latest papers from the arXiv repository
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="card animate-pulse">
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-200 rounded mb-4"></div>
                <div className="flex justify-between items-center">
                  <div className="h-3 bg-gray-200 rounded w-20"></div>
                  <div className="h-3 bg-gray-200 rounded w-16"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Recent Articles
            </h2>
            <p className="text-lg text-gray-600">
              Unable to load recent articles. Please try again later.
            </p>
          </div>
        </div>
      </section>
    )
  }

  const articles = data?.articles || []

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Recent Articles
          </h2>
          <p className="text-lg text-gray-600">
            Latest papers from the arXiv repository
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="/search"
            className="btn-primary"
          >
            View More Articles
          </a>
        </div>
      </div>
    </section>
  )
}

function ArticleCard({ article }: { article: ArxivArticle }) {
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
      <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
        {truncateText(article.title, 100)}
      </h3>
      
      <div className="flex items-center text-sm text-gray-600 mb-2">
        <User className="h-4 w-4 mr-1" />
        <span className="line-clamp-1">
          {article.authors.slice(0, 2).join(', ')}
          {article.authors.length > 2 && ` +${article.authors.length - 2} more`}
        </span>
      </div>

      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
        {truncateText(article.abstract, 150)}
      </p>

      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
        <div className="flex items-center">
          <Calendar className="h-4 w-4 mr-1" />
          <span>{formatDate(article.published)}</span>
        </div>
        <div className="flex flex-wrap gap-1">
          {article.categories.slice(0, 2).map((category) => (
            <span
              key={category}
              className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
            >
              {category}
            </span>
          ))}
        </div>
      </div>

      <div className="flex gap-2">
        <a
          href={article.links.pdf}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 btn-secondary text-center text-sm"
        >
          <ExternalLink className="h-4 w-4 inline mr-1" />
          PDF
        </a>
        <a
          href={article.links.abs}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 btn-secondary text-center text-sm"
        >
          Abstract
        </a>
      </div>
    </div>
  )
}
