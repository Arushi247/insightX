'use client'

import React from 'react'
import { ArxivArticle } from '@/lib/arxiv'
import { format } from 'date-fns'
import { Calendar, User, Tag } from 'lucide-react'

interface ArticleHeaderProps {
  article: ArxivArticle
}

export default function ArticleHeader({ article }: ArticleHeaderProps) {
  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'MMMM dd, yyyy')
    } catch {
      return dateString
    }
  }

  return (
    <div className="card mb-6">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">
        {article.title}
      </h1>
      
      <div className="space-y-3">
        {/* Authors */}
        <div className="flex items-start">
          <User className="h-5 w-5 text-gray-400 mr-2 mt-0.5 flex-shrink-0" />
          <div className="flex flex-wrap gap-2">
            {article.authors.map((author, index) => (
              <span
                key={index}
                className="text-gray-700 hover:text-primary-600 transition-colors cursor-pointer"
              >
                {author}
                {index < article.authors.length - 1 && ', '}
              </span>
            ))}
          </div>
        </div>

        {/* Publication Dates */}
        <div className="flex items-center text-gray-600">
          <Calendar className="h-5 w-5 text-gray-400 mr-2 flex-shrink-0" />
          <span className="mr-4">
            Published: {formatDate(article.published)}
          </span>
          {article.updated !== article.published && (
            <span>
              Updated: {formatDate(article.updated)}
            </span>
          )}
        </div>

        {/* Categories */}
        <div className="flex items-start">
          <Tag className="h-5 w-5 text-gray-400 mr-2 mt-0.5 flex-shrink-0" />
          <div className="flex flex-wrap gap-2">
            {article.categories.map((category) => (
              <span
                key={category}
                className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium"
              >
                {category}
              </span>
            ))}
          </div>
        </div>

        {/* DOI and Journal Reference */}
        <div className="space-y-2 pt-2 border-t">
          {article.doi && (
            <div className="text-sm">
              <span className="font-medium text-gray-700">DOI: </span>
              <a
                href={`https://doi.org/${article.doi}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-600 hover:text-primary-700"
              >
                {article.doi}
              </a>
            </div>
          )}
          
          {article.journal_ref && (
            <div className="text-sm">
              <span className="font-medium text-gray-700">Journal: </span>
              <span className="text-gray-600">{article.journal_ref}</span>
            </div>
          )}
          
          {article.comment && (
            <div className="text-sm">
              <span className="font-medium text-gray-700">Comment: </span>
              <span className="text-gray-600">{article.comment}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
