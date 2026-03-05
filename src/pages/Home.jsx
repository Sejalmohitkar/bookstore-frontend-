import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { booksAPI } from '../utils/api';
import HeroBanner from '../../src/components/HeroBanner';
import BestSellerSection from '../../src/components/BestSellerSection';
import BookCard from '../../src/components/BookCard';
import { SkeletonCard } from '../../src/components/UI';


const CATEGORIES = [
  { label: 'Fiction', emoji: '📖' },
  { label: 'Non-Fiction', emoji: '📰' },
  { label: 'Self-Help', emoji: '🧠' },
  { label: 'Biography', emoji: '👤' },
  { label: 'Mystery', emoji: '🔍' },
  { label: 'Thriller', emoji: '⚡' },
  { label: 'Fantasy', emoji: '🧙' },
  { label: 'Children', emoji: '🧸' },
  { label: 'Romance', emoji: '❤️' },
  { label: 'History', emoji: '🏛️' },
];

export default function Home() {
  const [bestsellers, setBestsellers] = useState([]);
  const [allBooks, setAllBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       setLoading(true);
  //       const [bsRes, allRes] = await Promise.all([
  //         booksAPI.getBestsellers(5),
  //         booksAPI.getAll({ limit: 5, page: 1 }),
  //       ]);
  //       setBestsellers(bsRes.data || []);
  //       setAllBooks(allRes.data || []);
  //     } catch (err) {
  //       setError(err.message);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };
  //   fetchData();
  // }, []);

  useEffect(() => {
  const fetchData = async () => {
    try {
      setLoading(true);

      const [bsRes, allRes] = await Promise.all([
        booksAPI.getBestsellers(5),
        booksAPI.getAll({ limit: 5, page: 1 }),
      ]);

      setBestsellers(bsRes.data || []);
      setAllBooks(allRes.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  fetchData();
}, []);

  return (
    <div className="bg-white">
      {/* Hero Banner */}
      <HeroBanner />

      {/* Category chips strip */}
      <div className="bg-gray-50 border-b border-gray-100 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
            {CATEGORIES.map(({ label, emoji }) => (
              <button
                key={label}
                onClick={() => navigate(`/books?category=${label}`)}
                className="shrink-0 flex items-center gap-1.5 px-5 py-2 rounded-full text-sm font-semibold
                  border-2 border-gray-200 bg-white text-gray-700
                  hover:border-[#FFD000] hover:bg-[#FFD000] hover:text-black transition-all duration-200 whitespace-nowrap"
              >
                <span>{emoji}</span>
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Best Seller Section */}
      <BestSellerSection books={bestsellers} loading={loading} error={error} />

      {/* Divider */}
      <div className="h-3 bg-gray-50" />

      {/* Most Anticipated / New Arrivals Section */}
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start justify-between mb-1">
            <div>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight"
                style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
                New Arrivals
              </h2>
              <p className="text-sm text-gray-400 mt-1 mb-6">Fresh off the shelves.</p>
            </div>
            <button
              onClick={() => navigate('/books')}
              className="flex items-center gap-1.5 px-5 py-2.5 border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors shrink-0 mt-1"
            >
              Show All
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </button>
          </div>
          <div className="w-16 h-1 bg-[#FFD000] rounded-full mb-8" />

          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {Array.from({ length: 5 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {allBooks.map(book => <BookCard key={book._id} book={book} />)}
            </div>
          )}
        </div>
      </section>

      {/* Promo banner strip */}
      <section className="py-8 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-black text-white" style={{ fontFamily: 'Georgia, serif' }}>
              Manage Your Store
            </h3>
            <p className="text-gray-400 text-sm mt-0.5">Add, edit & manage books from the admin panel.</p>
          </div>
          <button
            onClick={() => navigate('/admin')}
            className="bg-[#FFD000] hover:bg-yellow-400 text-black font-bold px-8 py-3 rounded-full text-sm transition-all hover:shadow-lg shrink-0"
          >
            Go to Admin Panel →
          </button>
        </div>
      </section>
    </div>
  );
}
