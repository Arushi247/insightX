import React from 'react'
import { Bookmark, Users, Bell, TrendingUp, FileText, MessageSquare } from 'lucide-react'

export default function FeaturesSection() {
  const features = [
    {
      icon: FileText,
      title: 'Comprehensive Database',
      description: 'Access millions of scholarly articles from arXiv across all scientific disciplines'
    },
    {
      icon: Bookmark,
      title: 'Save & Organize',
      description: 'Create your personal library of favorite papers and organize them by topics'
    },
    {
      icon: Bell,
      title: 'Smart Alerts',
      description: 'Get notified about new publications in your areas of interest via email or in-app'
    },
    {
      icon: Users,
      title: 'User Accounts',
      description: 'Create an account to sync your preferences and access across all devices'
    },
    {
      icon: MessageSquare,
      title: 'Discussion Forum',
      description: 'Engage with the academic community through our discussion platform'
    },
    {
      icon: TrendingUp,
      title: 'Reading History',
      description: 'Track your reading progress and discover papers you might have missed'
    }
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Everything You Need for Academic Research
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our platform provides all the tools you need to discover, organize, and engage with scholarly content
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card hover:shadow-md transition-shadow">
              <div className="flex items-center mb-4">
                <div className="bg-primary-100 rounded-lg p-3 mr-4">
                  <feature.icon className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {feature.title}
                </h3>
              </div>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
