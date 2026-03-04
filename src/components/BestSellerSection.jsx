import { useNavigate } from 'react-router-dom';
import BookCard from './BookCard';
import { SkeletonCard } from './UI';

export default function BestSellerSection({ books = [], loading = false, error = null }) {
  const navigate = useNavigate();

  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="flex items-start justify-between mb-1">
          <div>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
              Best Se<span className="relative inline-block">
                {/* The "1" instead of "l" mimics the Crossword branding */}
                <span>ll</span>
              </span>er
            </h2>
            <p className="text-sm text-gray-400 mt-1 mb-6">Read What Millions Have Loved!</p>
          </div>
          <button
            onClick={() => navigate('/books?isBestSeller=true')}
            className="flex items-center gap-1.5 px-5 py-2.5 border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors shrink-0 mt-1"
          >
            Show All
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </button>
        </div>

        {/* Divider line under title */}
        <div className="w-16 h-1 bg-[#FFD000] rounded-full mb-8" />

        {/* Books grid */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {Array.from({ length: 5 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : error ? (
          <div className="text-center py-12 text-gray-400">
            <p className="text-4xl mb-3">⚠️</p>
            <p className="text-sm">{error}</p>
          </div>
        ) : books.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <p className="text-5xl mb-4">📚</p>
            <p>No bestsellers yet. Add some from the Admin panel!</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {books.slice(0, 5).map((book) => (
              <BookCard key={book._id} book={book} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
