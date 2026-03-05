import { useState } from "react";

export default function BookCard({ book, isAdmin, onEdit, onDelete }) {
  const [imgError, setImgError] = useState(false);
  const [added, setAdded] = useState(false);

  const fallback = `https://via.placeholder.com/300x420/fff9e6/333333?text=${encodeURIComponent(book?.title?.substring(0, 12) || "Book")}`;

  // Calculate a fake "original" price (MRP) if not provided
  const mrp = book?.mrp || Math.round((book?.price || 299) * 1.3);
  const discount = Math.round(((mrp - (book?.price || 299)) / mrp) * 100);

  // const handleAddToBag = () => {
  //   setAdded(true);
  //   setTimeout(() => setAdded(false), 1800);
  // };

  const handleAddToBag = () => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const alreadyAdded = cart.find((item) => item._id === book._id);

  if (!alreadyAdded) {
    cart.push(book);
    localStorage.setItem("cart", JSON.stringify(cart));
  }

  setAdded(true);
  setTimeout(() => setAdded(false), 1500);
};

  return (
    <div
      className="group flex flex-col bg-white rounded-xl border border-gray-100 overflow-hidden
      transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer"
    >
      {/* Book Cover */}
      <div
        className="relative overflow-hidden bg-gray-50 flex-shrink-0"
        style={{ paddingBottom: "138%" }}
      >
        <img
          src={imgError ? fallback : book?.image || fallback}
          alt={book?.title || "Book"}
          onError={() => setImgError(true)}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Bestseller ribbon */}
        {book?.isBestSeller && (
          <div className="absolute top-0 left-0 bg-[#FFD000] text-black text-[10px] font-bold px-3 py-1 rounded-br-lg">
            BESTSELLER
          </div>
        )}
      </div>

      {/* Book Info */}
      <div className="p-3 flex flex-col flex-1">
        <h3
          className="text-sm font-bold text-gray-900 leading-snug line-clamp-2 mb-0.5"
          style={{ fontFamily: "Georgia, serif" }}
        >
          {book?.title || "Book Title"}
        </h3>
        <p className="text-xs text-gray-500 mb-3 line-clamp-1">
          {book?.author || "Author Name"}
        </p>

        {/* Price row */}
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <span className="text-xs text-gray-400 line-through">₹ {mrp}</span>
          <span className="text-sm font-bold text-gray-900">
            ₹ {book?.price || 299}
          </span>
          {discount > 0 && (
            <span className="badge bg-[#4CAF50] text-white text-[10px] font-bold px-2 py-0.5 rounded">
              ₹ {mrp - (book?.price || 299)} Off
            </span>
          )}
        </div>

        {/* Add to Bag button */}
        <button
          onClick={handleAddToBag}
          className={`mt-auto w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all duration-200
            ${
              added
                ? "bg-green-500 text-white"
                : "bg-[#FFD000] hover:bg-[#f5c800] text-black hover:shadow-md"
            }`}
        >
          {added ? (
            <>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              Added!
            </>
          ) : (
            <>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.8}
                  d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0"
                />
              </svg>
              Add to Bag
            </>
          )}
        </button>

        {/* Admin Actions */}
        {isAdmin ? (
          <div className="mt-auto flex gap-2">
            <button
              onClick={() => onEdit(book)}
              className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition"
            >
              ✏️ Edit
            </button>

            <button
              onClick={() => onDelete(book._id)}
              className="flex-1 bg-red-600 text-white py-2 rounded-lg text-sm font-semibold hover:bg-red-700 transition"
            >
              🗑️ Delete
            </button>
          </div>
        ) : (
          <button
            onClick={handleAddToBag}
            className={`mt-auto w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all duration-200
      ${
        added
          ? "bg-green-500 text-white"
          : "bg-[#FFD000] hover:bg-[#f5c800] text-black hover:shadow-md"
      }`}
          >
            {added ? "Added!" : "Add to Bag"}
          </button>
        )}
      </div>
    </div>
  );
}
