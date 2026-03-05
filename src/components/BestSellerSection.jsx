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


// import { useNavigate } from "react-router-dom";

// const books = [
//   {
//     id: 1,
//     name: "Ikigai",
//     author: "Hector Garcia",
//     price: 509,
//     oldPrice: 599,
//     discount: "₹ 90 Off",
//     image: "https://m.media-amazon.com/images/I/71tbalAHYCL.jpg",
//   },
//   {
//     id: 2,
//     name: "The Art of Spending Money",
//     author: "Morgan Housel",
//     price: 424,
//     oldPrice: 499,
//     discount: "₹ 75 Off",
//     image: "https://m.media-amazon.com/images/I/81h2gWPTYJL.jpg",
//   },
//   {
//     id: 3,
//     name: "Manifest",
//     author: "Roxie Nafousi",
//     price: 509,
//     oldPrice: 599,
//     discount: "₹ 90 Off",
//         image: "https://m.media-amazon.com/images/I/71tbalAHYCL.jpg",

//   },
//   {
//     id: 4,
//     name: " My Messed-Up Love Story",
//     author: "Chetan Bhagat",
//     price: 339,
//     oldPrice: 399,
//     discount: "₹ 60 Off",
//     image: "https://m.media-amazon.com/images/I/71g2ednj0JL.jpg",
//   },
//   {
//     id: 5,
//     name: "Do It Today",
//     author: "Darius Foroux",
//     price: 253,
//     oldPrice: 299,
//     discount: "₹ 46 Off",
//     image: "https://m.media-amazon.com/images/I/71zytzrg6lL.jpg",
//   },
//   {
//     id: 1,
//     name: "Ikigai",
//     author: "Hector Garcia",
//     price: 509,
//     oldPrice: 599,
//     discount: "₹ 90 Off",
//     image: "https://m.media-amazon.com/images/I/71tbalAHYCL.jpg",
//   },
//   {
//     id: 2,
//     name: "The Art of Spending Money",
//     author: "Morgan Housel",
//     price: 424,
//     oldPrice: 499,
//     discount: "₹ 75 Off",
//     image: "https://m.media-amazon.com/images/I/81h2gWPTYJL.jpg",
//   },
//   {
//     id: 3,
//     name: "Manifest",
//     author: "Roxie Nafousi",
//     price: 509,
//     oldPrice: 599,
//     discount: "₹ 90 Off",
//         image: "https://m.media-amazon.com/images/I/71tbalAHYCL.jpg",

//   },
//   {
//     id: 4,
//     name: " My Messed-Up Love Story",
//     author: "Chetan Bhagat",
//     price: 339,
//     oldPrice: 399,
//     discount: "₹ 60 Off",
//     image: "https://m.media-amazon.com/images/I/71g2ednj0JL.jpg",
//   },
//   {
//     id: 5,
//     name: "Do It Today",
//     author: "Darius Foroux",
//     price: 253,
//     oldPrice: 299,
//     discount: "₹ 46 Off",
//     image: "https://m.media-amazon.com/images/I/71zytzrg6lL.jpg",
//   },
// ];

// const BestSeller = () => {
//   const navigate = useNavigate();

//   return (
//     <div className="bg-[#f3f3f3] px-12 py-20">
      
//       {/* Heading */}
//       <div className="flex justify-between items-start mb-12">
//         <div>
//           <h2 className="text-5xl font-bold tracking-tight">
//             Best Seller
//           </h2>
//           <p className="text-gray-600 mt-3 text-lg">
//             Read What Millions Have Loved.
//           </p>
//         </div>

//         <button
//           onClick={() => navigate("/bestsellers")}
//           className="border border-gray-400 px-6 py-3 rounded-xl text-sm hover:bg-black hover:text-white transition"
//         >
//           Show All ↗
//         </button>
//       </div>

//       {/* Scroll Section */}
//       <div className="flex gap-8 overflow-x-auto scrollbar-hide pb-4">
//         {books.map((book) => (
//           <div
//             key={book.id}
//             className="min-w-[300px] bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition"
//           >
//             {/* Book Image */}
//             <div className="flex justify-center">
//               <img
//                 src={book.image}
//                 alt={book.name}
//                 className="h-60 object-contain"
//               />
//             </div>

//             {/* Book Details */}
//             <div className="mt-6">
//               <h3 className="font-semibold text-lg leading-snug">
//                 {book.name}
//               </h3>

//               <p className="text-gray-500 text-sm mt-1">
//                 {book.author}
//               </p>

//               {/* Price Section */}
//               <div className="flex items-center gap-3 mt-3">
//                 <span className="text-gray-400 line-through text-sm">
//                   ₹ {book.oldPrice}
//                 </span>

//                 <span className="font-bold text-lg">
//                   ₹ {book.price}
//                 </span>

//                 <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-md">
//                   {book.discount}
//                 </span>
//               </div>

//               {/* Add to Bag Button */}
//               <button className="mt-5 w-full bg-[#F4D22B] hover:bg-yellow-400 py-3 rounded-xl font-medium flex items-center justify-center gap-2">
//                  Add to Bag
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default BestSeller;