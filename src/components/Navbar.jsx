import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const [search, setSearch] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/books?search=${encodeURIComponent(search.trim())}`);
      setSearch('');
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FFD000] shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-6">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 border-2 border-black rounded flex items-center justify-center bg-white">
              <span className="font-black text-black text-lg leading-none" style={{ fontFamily: 'Georgia, serif' }}>C</span>
            </div>
            <span className="font-black text-black text-sm tracking-widest uppercase hidden sm:block"
              style={{ fontFamily: 'Georgia, serif', letterSpacing: '0.18em' }}>
              CROSSWORD
            </span>
            {/* <image scr="https://www.crossword.in/" alt="logo" className='w-9'/> */}
          </Link>

          {/* Nav Links - desktop */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { label: 'Books', to: '/books' },
              { label: 'Stationery', to: '/books?category=Other' },
              { label: 'Toys', to: '/books?category=Children' },
              { label: 'Gifts', to: '/books' },
            ].map(({ label, to }) => (
              <NavLink
                key={label}
                to={to}
                className={({ isActive }) =>
                  `px-4 py-2 text-sm font-semibold text-black rounded transition-colors ${
                    isActive ? 'underline underline-offset-4' : 'hover:underline hover:underline-offset-4'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="flex-1 max-w-xl hidden md:flex">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search For ISBN, Book"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-full pl-5 pr-12 py-2.5 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black/20"
              />
              <button
                type="submit"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </form>

          {/* Right icons */}
          <div className="flex items-center gap-3">
            {/* Gift icon */}
            <button className="hidden sm:flex w-9 h-9 items-center justify-center rounded-full hover:bg-black/10 transition-colors text-black">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                  d="M20 12v10H4V12M22 7H2v5h20V7zM12 22V7M12 7H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z" />
              </svg>
            </button>

            {/* User icon */}
            <Link to="/admin" className="hidden sm:flex w-9 h-9 items-center justify-center rounded-full hover:bg-black/10 transition-colors text-black">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                  d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" />
              </svg>
            </Link>

            {/* Cart icon */}
            <button className="flex w-9 h-9 items-center justify-center rounded-full hover:bg-black/10 transition-colors text-black relative">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                  d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0" />
              </svg>
            </button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-full hover:bg-black/10 transition-colors"
            >
              {menuOpen
                ? <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                : <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
              }
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-black/10 bg-[#FFD000] px-4 py-3 space-y-1">
          <form onSubmit={handleSearch} className="mb-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search books..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-full pl-4 pr-10 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black/20"
              />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </form>
          {['Books', 'Stationery', 'Toys', 'Gifts'].map((item) => (
            <button key={item} onClick={() => { navigate('/books'); setMenuOpen(false); }}
              className="block w-full text-left px-4 py-2.5 text-sm font-semibold text-black hover:bg-black/10 rounded-lg">
              {item}
            </button>
          ))}
          <Link to="/admin" onClick={() => setMenuOpen(false)}
            className="block px-4 py-2.5 text-sm font-semibold text-black hover:bg-black/10 rounded-lg">
            Admin Panel
          </Link>
        </div>
      )}
    </header>
  );
}
