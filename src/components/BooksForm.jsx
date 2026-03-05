import { useState, useEffect } from 'react';

const CATEGORIES = [
  'Fiction', 'Non-Fiction', 'Mystery', 'Science Fiction', 'Biography',
  'History', 'Self-Help', 'Children', 'Romance', 'Thriller', 'Fantasy', 'Poetry', 'Comics', 'Other'
];

const EMPTY_FORM = {
  title: '', author: '', price: '', image: '',
  category: 'Fiction', isBestSeller: false, description: '', rating: ''
};

export default function BookForm({ book, onSubmit, onCancel, isLoading }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (book) {
      setForm({
        title: book.title || '',
        author: book.author || '',
        price: book.price || '',
        image: book.image || '',
        category: book.category || 'Fiction',
        isBestSeller: book.isBestSeller || false,
        description: book.description || '',
        rating: book.rating || ''
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [book]);

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) ;
    if (!form.author.trim()) errs.author = 'Author is required';
    if (!form.price || isNaN(form.price) || Number(form.price) < 0) errs.price = 'Valid price is required';
    if (!form.category) errs.category = 'Category is required';
    if (form.rating && (isNaN(form.rating) || form.rating < 0 || form.rating > 5)) errs.rating = 'Rating must be 0-5';
    return errs;
  };

//   const validate = () => {
//   const errs = {};
//   const trimmedTitle = form.title.trim();

//   // ✅ Title Validation
//   if (!trimmedTitle) {
//     errs.title = "Title is required";
//   } 
//   else if (trimmedTitle.split(/\s+/).length < 5) {
//     errs.title = "Title must contain at least five words";
//   }

//   // ✅ Author Validation
//   if (!form.author.trim()) {
//     errs.author = "Author is required";
//   }

//   // ✅ Price Validation
//   if (!form.price || isNaN(form.price) || Number(form.price) < 0) {
//     errs.price = "Valid price is required";
//   }

//   // ✅ Category Validation
//   if (!form.category) {
//     errs.category = "Category is required";
//   }

//   // ✅ Rating Validation
//   if (
//     form.rating &&
//     (isNaN(form.rating) || form.rating < 0 || form.rating > 5)
//   ) {
//     errs.rating = "Rating must be 0-5";
//   }

//   return errs;
// };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    onSubmit({ ...form, price: Number(form.price), rating: form.rating ? Number(form.rating) : 0 });
  };

  const Field = ({ label, name, type = 'text', required, ...props }) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      <input
        type={type} name={name} value={form[name]} onChange={handleChange}
        className={`input-field ${errors[name] ? 'border-red-400 focus:ring-red-400' : ''}`}
        {...props}
      />
      {errors[name] && <p className="text-red-500 text-xs mt-1">{errors[name]}</p>}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Book Title" name="title" required placeholder="e.g. The Alchemist" />
        <Field label="Author" name="author" required placeholder="e.g. Paulo Coelho" />
        <Field label="Price (₹)" name="price" type="number" required placeholder="299" min="0" step="0.01" />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Category <span className="text-red-400">*</span>
          </label>
          <select name="category" value={form.category} onChange={handleChange}
            className={`input-field ${errors.category ? 'border-red-400' : ''}`}>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <Field label="Rating (0-5)" name="rating" type="number" placeholder="4.5" min="0" max="5" step="0.1" />
        <div className="flex items-end pb-1">
          <label className="flex items-center gap-3 cursor-pointer">
            <div className="relative">
              <input type="checkbox" name="isBestSeller" checked={form.isBestSeller} onChange={handleChange} className="sr-only" />
              <div className={`w-11 h-6 rounded-full transition-colors ${form.isBestSeller ? 'bg-brand-600' : 'bg-gray-200'}`} />
              <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${form.isBestSeller ? 'translate-x-5' : ''}`} />
            </div>
            <span className="text-sm font-medium text-gray-700">Mark as Bestseller</span>
          </label>
        </div>
      </div>

      <Field label="Cover Image URL" name="image" placeholder="https://covers.openlibrary.org/..." />

      {/* Image preview */}
      {form.image && (
        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
          <img src={form.image} alt="preview" className="w-12 h-16 object-cover rounded shadow-sm" onError={(e) => e.target.style.display='none'} />
          <span className="text-xs text-gray-500">Image preview</span>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
        <textarea name="description" value={form.description} onChange={handleChange} rows={3}
          placeholder="Brief description of the book..."
          className="input-field resize-none" />
      </div>

      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={isLoading}
          className="btn-primary flex-1 justify-center disabled:opacity-60">
          {isLoading ? '⏳ Saving...' : book ? '✅ Update Book' : '➕ Add Book'}
        </button>
        <button type="button" onClick={onCancel} className="btn-secondary">
          Cancel
        </button>
      </div>
    </form>
  );
}
