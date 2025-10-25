'use client'

import React from 'react'
import { useParams } from 'next/navigation'
import { useQuery } from '@tanstack/react-query'
import { getArxivArticle } from '@/lib/arxiv'
import ArticleHeader from '@/components/article/ArticleHeader'
import ArticleContent from '@/components/article/ArticleContent'
import ArticleActions from '@/components/article/ArticleActions'
import RelatedArticles from '@/components/article/RelatedArticles'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function ArticlePage() {
  const params = useParams()
  const articleId = params?.id as string

  const { data: article, isLoading, error } = useQuery(
    ['article', articleId],
    () => getArxivArticle(articleId),
    {
      enabled: !!articleId,
    }
  )

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded mb-4"></div>
            <div className="h-4 bg-gray-200 rounded mb-8 w-1/4"></div>
            <div className="card">
              <div className="h-6 bg-gray-200 rounded mb-4"></div>
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 rounded mb-4 w-3/4"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !article) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Article Not Found
            </h1>
            <p className="text-gray-600 mb-8">
              The article you're looking for doesn't exist or has been removed.
            </p>
            <Link href="/search" className="btn-primary">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Search
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link
            href="/search"
            className="inline-flex items-center text-primary-600 hover:text-primary-700 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Search
          </Link>
        </div>

        {/* Article Header */}
        <ArticleHeader article={article} />

        {/* Article Actions */}
        <ArticleActions article={article} />

        {/* Article Content */}
        <ArticleContent article={article} />

        {/* Related Articles */}
        <RelatedArticles article={article} />
      </div>
    </div>
  )
}
