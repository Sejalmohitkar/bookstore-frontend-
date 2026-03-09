import { useState, useEffect, useCallback } from "react";
import { booksAPI } from "../utils/api";
import BookForm from "../../src/components/BooksForm";
// import Pagination from "../../src/components/BestSellerSection";
import {
  LoadingSpinner,
  ErrorMessage,
  EmptyState,
} from "../../src/components/UI";

export default function Admin() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [toast, setToast] = useState(null);
  const [pagination, setPagination] = useState({
    total: 0,
    totalPages: 1,
    currentPage: 1,
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const fetchBooks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const params = { page: currentPage, limit: 12 };
      if (search) params.search = search;
      const res = await booksAPI.getAll(params);

      setBooks(res.data || []); // 👈 books array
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
  }, [currentPage, search]);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const handleSubmit = async (formData) => {
    try {
      setFormLoading(true);
      if (editingBook) {
        await booksAPI.update(editingBook._id, formData);
        showToast("✅ Book updated successfully!");
      } else {
        await booksAPI.create(formData);
        showToast("✅ Book added successfully!");
      }
      setShowForm(false);
      setEditingBook(null);
      fetchBooks();
    } catch (err) {
      showToast(`❌ ${err.message}`, "error");
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await booksAPI.delete(id);
      showToast("🗑️ Book deleted successfully!");
      setDeleteConfirm(null);
      fetchBooks();
    } catch (err) {
      showToast(`❌ ${err.message}`, "error");
    }
  };

  const openEdit = (book) => {
    setEditingBook(book);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingBook(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 ">
      {/* Toast */}
      {toast && (
        <div
          className={`fixed top-20 right-4 z-50 px-5 py-3.5 rounded-xl shadow-xl text-white text-sm font-medium transition-all duration-300 ${
            toast.type === "error" ? "bg-red-500" : "bg-green-600"
          }`}
        >
          {toast.message}
        </div>
      )}

      {/* Delete confirmation modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl">
            <div className="text-center">
              <div className="text-4xl mb-3">🗑️</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Delete Book?
              </h3>
              <p className="text-gray-500 text-sm mb-6">
                This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="btn-secondary flex-1 justify-center"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDelete(deleteConfirm)}
                  className="btn-danger flex-1"
                >
                  Yes, Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1
            className="text-3xl sm:text-4xl font-bold text-gray-900"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Admin Panel
          </h1>
          <p className="text-gray-500 mt-1">Manage your book catalog</p>
        </div>
        {!showForm && (
          <button
            onClick={() => {
              setShowForm(true);
              setEditingBook(null);
            }}
            className="btn-primary"
          >
            ➕ Add New Book
          </button>
        )}
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
        {[
          { label: "Total Books", value: pagination.total, icon: "📚" },
          {
            label: "Current Page",
            value: `${pagination.currentPage} / ${pagination.totalPages}`,
            icon: "📄",
          },
          { label: "Status", value: "Online", icon: "🟢" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-xl border border-gray-100 px-5 py-4 flex items-center gap-3"
          >
            <span className="text-2xl">{stat.icon}</span>
            <div>
              <p className="text-xs text-gray-500">{stat.label}</p>
              <p className="font-bold text-gray-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-8">
          <h2
            className="text-xl font-bold text-gray-900 mb-6"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            {editingBook ? `✏️ Edit: ${editingBook.title}` : "➕ Add New Book"}
          </h2>
          <BookForm
            book={editingBook}
            onSubmit={handleSubmit}
            onCancel={closeForm}
            isLoading={formLoading}
          />
        </div>
      )}

      {/* Search */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Search books..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="input-field flex-1 max-w-md"
        />
        {search && (
          <button onClick={() => setSearch("")} className="btn-secondary">
            Clear
          </button>
        )}
      </div>

      {/* Book Grid */}
      {loading ? (
        <LoadingSpinner message="Loading books..." />
      ) : error ? (
        <ErrorMessage message={error} onRetry={fetchBooks} />
      ) : books.length === 0 ? (
        <EmptyState
          title="No books found"
          description="Add your first book using the button above."
        />
      ) : (
        <>

          <div className="overflow-x-auto bg-white rounded-xl border border-gray-200 shadow-sm">
  <table className="min-w-full text-sm text-left">
    
    {/* Table Header */}
    <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
      <tr>
        <th className="px-4 py-3">Image</th>
        <th className="px-4 py-3">Title</th>
        <th className="px-4 py-3">Author</th>
        <th className="px-4 py-3">Category</th>
        <th className="px-4 py-3">Price</th>
        <th className="px-4 py-3">Rating</th>
        <th className="px-4 py-3 text-center">Actions</th>
      </tr>
    </thead>

    {/* Table Body */}
    <tbody className="divide-y">
      {books.map((book) => (
        <tr key={book._id} className="hover:bg-gray-50">

          {/* Image */}
          <td className="px-4 py-3">
            <img
              src={book.image}
              alt={book.title}
              className="w-14 h-20 object-cover rounded"
            />
          </td>

          {/* Title */}
          <td className="px-4 py-3 font-medium text-gray-900">
            {book.title}
          </td>

          {/* Author */}
          <td className="px-4 py-3 text-gray-600">
            {book.author}
          </td>

          {/* Category */}
          <td className="px-4 py-3 text-gray-600">
            {book.category}
          </td>

          {/* Price */}
          <td className="px-4 py-3 font-semibold">
            ₹{book.price}
          </td>

          {/* Rating */}
          <td className="px-4 py-3">
            ⭐ {book.rating || "N/A"}
          </td>

          {/* Actions */}
          <td className="px-4 py-3 flex gap-3 justify-center">

            {/* Edit */}
            <button
              onClick={() => openEdit(book)}
              className="text-blue-600 hover:text-blue-800 text-lg"
              title="Edit Book"
            >
              ✏️
            </button>

            {/* Delete */}
            <button
              onClick={() => setDeleteConfirm(book._id)}
              className="text-red-600 hover:text-red-800 text-lg"
              title="Delete Book"
            >
              🗑️
            </button>

          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
          {/* <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            onPageChange={(page) => {
              setCurrentPage(page);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          /> */}
        </>
      )}
    </div>
  );
}
