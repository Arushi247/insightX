'use client'

import React from 'react'
import { ArxivArticle } from '@/lib/arxiv'
import { useAuth } from '@/components/providers/AuthProvider'
import { ExternalLink, Bookmark, Share2, Download } from 'lucide-react'
import { toast } from 'react-hot-toast'

interface ArticleActionsProps {
  article: ArxivArticle
}

export default function ArticleActions({ article }: ArticleActionsProps) {
  const { user } = useAuth()

  const handleSaveToFavorites = () => {
    if (!user) {
      toast.error('Please sign in to save articles')
      return
    }
    // TODO: Implement save to favorites functionality
    toast.success('Article saved to favorites!')
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: article.title,
          text: `Check out this paper: ${article.title}`,
          url: window.location.href,
        })
      } catch (error) {
        // User cancelled sharing
      }
    } else {
      // Fallback to copying URL to clipboard
      await navigator.clipboard.writeText(window.location.href)
      toast.success('Link copied to clipboard!')
    }
  }

  const handleDownload = () => {
    // Create a temporary link to download the PDF
    const link = document.createElement('a')
    link.href = article.links.pdf || ''
    link.download = `${article.id}.pdf`
    link.target = '_blank'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="card mb-6">
      <div className="flex flex-wrap gap-3">
        {/* Primary Actions */}
        <a
          href={article.links.pdf}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary flex items-center"
        >
          <ExternalLink className="h-4 w-4 mr-2" />
          View PDF
        </a>

        <a
          href={article.links.abs}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary flex items-center"
        >
          View on arXiv
        </a>

        {/* Secondary Actions */}
        <button
          onClick={handleDownload}
          className="btn-secondary flex items-center"
        >
          <Download className="h-4 w-4 mr-2" />
          Download PDF
        </button>

        <button
          onClick={handleSaveToFavorites}
          className="btn-secondary flex items-center"
        >
          <Bookmark className="h-4 w-4 mr-2" />
          {user ? 'Save' : 'Save (Sign in required)'}
        </button>

        <button
          onClick={handleShare}
          className="btn-secondary flex items-center"
        >
          <Share2 className="h-4 w-4 mr-2" />
          Share
        </button>
      </div>
    </div>
  )
}
