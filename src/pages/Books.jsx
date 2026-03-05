import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { booksAPI } from "../utils/api";
import BookCard from "../components/BookCard";
import Pagination from "../components/Pagination";
import { SkeletonCard, ErrorMessage, EmptyState } from "../components/UI";

const CATEGORIES = [
  "All",
  "Fiction",
  "Non-Fiction",
  "Mystery",
  "Science Fiction",
  "Biography",
  "History",
  "Self-Help",
  "Children",
  "Romance",
  "Thriller",
  "Fantasy",
  "Poetry",
  "Comics",
  "Other",
];
const SORT_OPTIONS = [
  { value: "", label: "Latest" },
  { value: "bestseller", label: "Bestsellers" },
];

export default function Books() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    total: 0,
    totalPages: 1,
    currentPage: 1,
  });
  const [localSearch, setLocalSearch] = useState(
    searchParams.get("search") || "",
  );

  const currentPage = parseInt(searchParams.get("page") || "1");
  const currentCategory = searchParams.get("category") || "";
  const currentSearch = searchParams.get("search") || "";
  const currentBestseller = searchParams.get("isBestSeller") || "";

  const fetchBooks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const params = { page: currentPage, limit: 12 };
      if (currentCategory) params.category = currentCategory;
      if (currentSearch) params.search = currentSearch;
      if (currentBestseller) params.isBestSeller = currentBestseller;

      const res = await booksAPI.getAll(params);
      setBooks(res.data.data || []);
      setPagination({
        total: res.data.total,
        totalPages: res.data.totalPages,
        currentPage: res.data.currentPage,
      });
      console.log(res.data);
      setPagination({
        total: res.total,
        totalPages: res.totalPages,
        currentPage: res.currentPage,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [currentPage, currentCategory, currentSearch, currentBestseller]);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const updateParam = (key, value) => {
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value);
    else params.delete(key);
    params.delete("page");
    setSearchParams(params);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    updateParam("search", localSearch.trim());
  };

  const handlePageChange = (page) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", page);
    setSearchParams(params);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const clearFilters = () => {
    setLocalSearch("");
    setSearchParams({});
  };

  const hasFilters = currentCategory || currentSearch || currentBestseller;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Page Header */}
      <div className="mb-8">
        <h1
          className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          All Books
        </h1>
        <p className="text-gray-500">
          {!loading &&
            `Showing ${pagination.total} book${pagination.total !== 1 ? "s" : ""}`}
          {currentSearch && (
            <span className="text-brand-600"> for "{currentSearch}"</span>
          )}
        </p>
      </div>

      {/* Search + Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-8">
        {/* Search bar */}
        <form onSubmit={handleSearch} className="flex gap-2 mb-4">
          <input
            type="text"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Search by title or author..."
            className="input-field flex-1"
          />
          <button type="submit" className="btn-primary shrink-0">
            🔍 Search
          </button>
          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="btn-secondary shrink-0"
            >
              Clear
            </button>
          )}
        </form>

        {/* Category filters */}
        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => updateParam("category", cat === "All" ? "" : cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                (cat === "All" && !currentCategory) || currentCategory === cat
                  ? "bg-brand-600 text-white shadow-sm"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
          <button
            onClick={() =>
              updateParam("isBestSeller", currentBestseller ? "" : "true")
            }
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              currentBestseller
                ? "bg-amber-500 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            ⭐ Bestsellers
          </button>
        </div>
      </div>

      {/* Books Grid */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-5">
          {Array.from({ length: 12 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : error ? (
        <ErrorMessage message={error} onRetry={fetchBooks} />
      ) : books.length === 0 ? (
        <EmptyState
          title="No books found"
          description={
            hasFilters
              ? "Try adjusting your search or filters."
              : "No books in the catalog yet."
          }
        />
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-5">
            {books.map((book) => (
              <BookCard key={book._id} book={book} />
            ))}
          </div>
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
}
