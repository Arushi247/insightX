'use client'

import React, { useState } from 'react'
import { ArxivArticle } from '@/lib/arxiv'
import { ChevronDown, ChevronUp } from 'lucide-react'

interface ArticleContentProps {
  article: ArxivArticle
}

export default function ArticleContent({ article }: ArticleContentProps) {
  const [showFullAbstract, setShowFullAbstract] = useState(false)

  const abstractWords = article.abstract.split(' ')
  const shouldTruncate = abstractWords.length > 100
  const displayAbstract = showFullAbstract || !shouldTruncate 
    ? article.abstract 
    : abstractWords.slice(0, 100).join(' ') + '...'

  return (
    <div className="card mb-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Abstract</h2>
      
      <div className="prose prose-gray max-w-none">
        <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
          {displayAbstract}
        </p>
        
        {shouldTruncate && (
          <button
            onClick={() => setShowFullAbstract(!showFullAbstract)}
            className="flex items-center text-primary-600 hover:text-primary-700 mt-4 text-sm font-medium"
          >
            {showFullAbstract ? (
              <>
                <ChevronUp className="h-4 w-4 mr-1" />
                Show Less
              </>
            ) : (
              <>
                <ChevronDown className="h-4 w-4 mr-1" />
                Show More
              </>
            )}
          </button>
        )}
      </div>
    </div>
  )
}
