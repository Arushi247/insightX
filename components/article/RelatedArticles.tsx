'use client'

import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { ArxivArticle, searchArxiv } from '@/lib/arxiv'
import { format } from 'date-fns'
import { ExternalLink, Calendar, User } from 'lucide-react'

interface RelatedArticlesProps {
  article: ArxivArticle
}

export default function RelatedArticles({ article }: RelatedArticlesProps) {
  // Search for related articles using the first category
  const primaryCategory = article.categories[0]
  
  const { data, isLoading } = useQuery(
    ['related-articles', primaryCategory, article.id],
    () => searchArxiv({
      category: primaryCategory,
      maxResults: 5,
      sortBy: 'submittedDate'
    }),
    {
      enabled: !!primaryCategory,
    }
  )

  if (isLoading) {
    return (
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Related Articles</h2>
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-3 bg-gray-200 rounded mb-2 w-3/4"></div>
              <div className="h-3 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (!data || data.articles.length === 0) {
    return null
  }

  // Filter out the current article and limit to 4 related articles
  const relatedArticles = data.articles
    .filter(relatedArticle => relatedArticle.id !== article.id)
    .slice(0, 4)

  if (relatedArticles.length === 0) {
    return null
  }

  return (
    <div className="card">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        Related Articles in {primaryCategory}
      </h2>
      
      <div className="space-y-4">
        {relatedArticles.map((relatedArticle) => (
          <RelatedArticleCard key={relatedArticle.id} article={relatedArticle} />
        ))}
      </div>
    </div>
  )
}

function RelatedArticleCard({ article }: { article: ArxivArticle }) {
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
    <div className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
      <h3 className="font-medium text-gray-900 mb-2 line-clamp-2">
        <a
          href={`/article/${article.id}`}
          className="hover:text-primary-600 transition-colors"
        >
          {truncateText(article.title, 120)}
        </a>
      </h3>
      
      <div className="flex items-center text-sm text-gray-600 mb-2">
        <User className="h-4 w-4 mr-1 flex-shrink-0" />
        <span className="line-clamp-1">
          {article.authors.slice(0, 2).join(', ')}
          {article.authors.length > 2 && ` +${article.authors.length - 2} more`}
        </span>
      </div>

      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
        {truncateText(article.abstract, 150)}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex items-center text-xs text-gray-500">
          <Calendar className="h-3 w-3 mr-1" />
          <span>{formatDate(article.published)}</span>
        </div>
        
        <div className="flex gap-2">
          <a
            href={`/article/${article.id}`}
            className="text-primary-600 hover:text-primary-700 text-sm font-medium"
          >
            View Details
          </a>
          <a
            href={article.links.pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center"
          >
            <ExternalLink className="h-3 w-3 mr-1" />
            PDF
          </a>
        </div>
      </div>
    </div>
  )
}
