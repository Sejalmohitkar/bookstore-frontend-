import { Link, useNavigate } from 'react-router-dom';

const POPULAR_SEARCHES = [
  'New Arrivals', 'Best Sellers', 'Birthday Gifts', 'Romance Novels',
  'Mystery & Thrillers', 'Self-Help Bestsellers', "Children's Picture Books",
  'Board Games & Puzzles', 'Educational & STEM Toys', 'Fantasy Books'
];

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="bg-[#FFD000]">
      {/* Main footer columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">

          {/* Brand column */}
          <div className="md:col-span-1">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 border-2 border-black rounded flex items-center justify-center bg-white">
                <span className="font-black text-black text-lg" style={{ fontFamily: 'Georgia, serif' }}>C</span>
              </div>
              <span className="font-black text-black text-sm tracking-widest uppercase"
                style={{ fontFamily: 'Georgia, serif', letterSpacing: '0.18em' }}>
                CROSSWORD
              </span>
            </div>
            <p className="text-sm text-black/70 leading-relaxed mb-4 max-w-[220px]">
              Crossword Bookstore draws book lovers of all ages into a community where they can discover great books, engage with booklovers and meet their favourite literary personalities.
            </p>
            <p className="text-sm text-black font-medium mb-1">estore@crossword.in</p>
            <p className="text-sm text-black font-medium">+91 85302 06759</p>
          </div>

          {/* Category column */}
          <div>
            <h4 className="font-bold text-black text-base mb-4">Category</h4>
            <ul className="space-y-2.5">
              {['Books', 'New & Noteworthy', 'Top 50', 'Crossword Recommends', 'Kids Books', 'Toys & Games', 'Stationery & Gifts', 'The Write Place'].map(item => (
                <li key={item}>
                  <Link to="/books" className="text-sm text-black/80 hover:text-black hover:underline transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Useful Links column */}
          <div>
            <h4 className="font-bold text-black text-base mb-4">Useful links</h4>
            <ul className="space-y-2.5">
              {['Secure Shopping', 'Privacy Policy', 'Terms of Use', 'Shipping Policy', 'Returns Policy', 'Payment Option', 'Crossword Gift Card T&C'].map(item => (
                <li key={item}>
                  <Link to="/" className="text-sm text-black/80 hover:text-black hover:underline transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About us column */}
          <div>
            <h4 className="font-bold text-black text-base mb-4">About us</h4>
            <ul className="space-y-2.5">
              {['About Us', 'Store Locator', 'Blogs'].map(item => (
                <li key={item}>
                  <Link to="/" className="text-sm text-black/80 hover:text-black hover:underline transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Store & Support column */}
          <div>
            <h4 className="font-bold text-black text-base mb-4">Store & Support</h4>
            <ul className="space-y-2.5">
              {['Careers', 'Become a Franchisee', 'Contact Us', 'Track your order'].map(item => (
                <li key={item}>
                  <Link to="/" className="text-sm text-black/80 hover:text-black hover:underline transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Popular Searches */}
      <div className="border-t border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h4 className="font-bold text-black text-base mb-4">Popular Searches</h4>
          <div className="flex flex-wrap gap-2">
            {POPULAR_SEARCHES.map(term => (
              <button
                key={term}
                onClick={() => navigate(`/books?search=${encodeURIComponent(term)}`)}
                className="px-4 py-2 border-2 border-black rounded-full text-sm font-medium text-black
                  hover:bg-black hover:text-[#FFD000] transition-all duration-200"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-black/70">
            © {new Date().getFullYear()} Crossword, All Rights Reserved.
          </p>

          {/* Social icons */}
          <div className="flex items-center gap-2">
            {/* Facebook */}
            <a href="#" className="w-8 h-8 border border-black/30 rounded flex items-center justify-center hover:bg-black hover:border-black group transition-colors">
              <svg className="w-3.5 h-3.5 text-black group-hover:text-[#FFD000]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
            </a>
            {/* LinkedIn */}
            <a href="#" className="w-8 h-8 border border-black/30 rounded flex items-center justify-center hover:bg-black hover:border-black group transition-colors">
              <svg className="w-3.5 h-3.5 text-black group-hover:text-[#FFD000]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            {/* X (Twitter) */}
            <a href="#" className="w-8 h-8 border border-black/30 rounded flex items-center justify-center hover:bg-black hover:border-black group transition-colors">
              <svg className="w-3.5 h-3.5 text-black group-hover:text-[#FFD000]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            {/* Instagram */}
            <a href="#" className="w-8 h-8 border border-black/30 rounded flex items-center justify-center hover:bg-black hover:border-black group transition-colors">
              <svg className="w-3.5 h-3.5 text-black group-hover:text-[#FFD000]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" strokeWidth="2" />
                <circle cx="12" cy="12" r="4" strokeWidth="2" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" strokeWidth="0" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
