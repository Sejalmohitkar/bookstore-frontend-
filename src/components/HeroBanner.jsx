import { useNavigate } from 'react-router-dom';

export default function HeroBanner() {
  const navigate = useNavigate();

  return (
    <section className="w-full overflow-hidden">
      {/* Main Hero Banner */}
      <div
        className="relative w-full min-h-[320px] sm:min-h-[380px] md:min-h-[420px] flex items-center"
        style={{
          background: 'linear-gradient(120deg, #FFF5B0 0%, #FFE44D 40%, #FFD000 100%)',
        }}
      >
        {/* Decorative circle */}
        <div className="absolute right-[15%] top-1/2 -translate-y-1/2 w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-white/20 blur-2xl pointer-events-none" />

        {/* Content container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col md:flex-row items-center justify-between gap-6 py-10">

          {/* Left text content */}
          <div className="flex-1 max-w-lg">
            <p className="text-sm font-semibold text-purple-700 uppercase tracking-widest mb-3">
              Women's Day Special
            </p>
            <h1
              className="text-4xl sm:text-5xl md:text-6xl font-black text-purple-800 leading-tight mb-4"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
            >
              YOU INSPIRE ME<br />
              <span className="text-purple-700">BEYOND WORDS</span>
            </h1>
            <p className="text-base sm:text-lg text-purple-700 font-medium mb-6">
              Celebrate with inspiring books by female authors.
            </p>

            <div className="flex items-center gap-4 flex-wrap">
              <button
                onClick={() => navigate('/books')}
                className="bg-purple-800 hover:bg-purple-900 text-white font-bold px-8 py-3.5 rounded-full text-base transition-all duration-200 shadow-lg hover:shadow-purple-900/30 hover:-translate-y-0.5"
              >
                Shop Now
              </button>

              {/* Discount badge */}
              <div className="relative w-24 h-24 flex-shrink-0">
                <div className="w-24 h-24 bg-purple-800 rounded-full flex flex-col items-center justify-center text-center shadow-xl">
                  <p className="text-white text-[10px] font-semibold leading-tight">Upto</p>
                  <p className="text-[#FFD000] text-2xl font-black leading-none">25%</p>
                  <p className="text-[#FFD000] text-[10px] font-black leading-tight">OFF</p>
                  <p className="text-white text-[9px] leading-tight">On Curated</p>
                  <p className="text-white text-[9px] font-bold leading-tight">Books</p>
                </div>
                {/* Peel effect */}
                <div className="absolute bottom-0 right-0 w-5 h-5 bg-yellow-200 rounded-tl-full" />
              </div>
            </div>
          </div>

          {/* Right illustration placeholder */}
          <div className="hidden md:flex items-end gap-4">
            {/* Illustrated figures (simplified SVG representations) */}
            <div className="flex items-end gap-3">
              {/* Figure 1 - left */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-32 bg-gradient-to-b from-yellow-400 to-red-400 rounded-t-full rounded-b-lg opacity-80" />
              </div>
              {/* Figure 2 - center group */}
              <div className="flex items-end gap-1 mb-4">
                <div className="w-16 h-28 bg-gradient-to-b from-purple-400 to-purple-600 rounded-t-full rounded-b-lg opacity-80" />
                <div className="w-16 h-24 bg-gradient-to-b from-pink-400 to-rose-500 rounded-t-full rounded-b-lg opacity-80" />
              </div>
              {/* Figure 3 - right with megaphone */}
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-pink-400 rounded-full mb-1 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 11l18-5v12L3 13v-2zm0 2v3l4-1.5V14L3 13z" />
                  </svg>
                </div>
                <div className="w-20 h-28 bg-gradient-to-b from-pink-300 to-blue-300 rounded-t-full rounded-b-lg opacity-80" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
