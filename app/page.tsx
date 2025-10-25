export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Scholarly Insight
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Welcome to your academic research platform
        </p>
        <div className="space-x-4">
          <a
            href="/search"
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
          >
            Search Articles
          </a>
          <a
            href="/browse"
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-2 px-4 rounded-lg transition-colors duration-200"
          >
            Browse Categories
          </a>
        </div>
      </div>
    </div>
  )
}