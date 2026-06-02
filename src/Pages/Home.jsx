import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router';

const Home = () => {
  // Directly subscribe to global store matrix telemetry changes
  const books = useSelector((state) => state.book?.books || []);

  return (
    <div className="bg-[#f8fafc] text-[#111827] font-sans antialiased min-h-screen flex flex-col">
      
      {/* ================= STICKY SYSTEM HEADER ================= */}
      <div className="bg-white border-b border-[#e2e8f0] sticky top-0 z-50 h-20 flex items-center">
        <div className="max-w-6xl w-full mx-auto px-6 md:px-10 flex justify-between items-center">
          
          <Link to="/" className="text-xs font-mono tracking-[0.25em] text-[#111827] font-bold uppercase hover:opacity-80 transition-opacity">
            METRIC . BOOKSHOP
          </Link>
          
          <div className="flex items-center gap-6 font-mono text-xs">
            <span className="text-[#475569] cursor-pointer hover:text-[#111827] transition-colors">
              Cart <span className="font-bold text-[#111827]">[0]</span>
            </span>
            <span className="text-[#64748b]">//</span>
            <Link to="/login" className="text-[#111827] font-bold hover:underline">
              [ Access Portal ]
            </Link>
          </div>

        </div>
      </div>

      {/* ================= MAIN CONTENT SPACE ================= */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-6 md:px-10 py-12">
        
        <div className="mb-10 pb-4 border-b border-[#e2e8f0]">
          <h1 className="text-2xl font-light tracking-tight text-[#111827]">
            Available Index <span className="font-mono text-xs text-[#64748b]">// live_catalog_sync</span>
          </h1>
        </div>

        {/* Minimalist Grid — Reactive card containment */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {books.map(book => (
            <div 
              key={book.id} 
              className="bg-white border border-[#e2e8f0] rounded p-6 flex flex-col justify-between hover:border-[#111827] transition-all duration-150 shadow-sm min-h-[220px]"
            >
              <div>
                {/* Meta Header */}
                <div className="flex justify-between items-center mb-3 font-mono text-[10px] text-[#64748b] tracking-wider uppercase">
                  <span>ID: {book.id}</span>
                  <span>[{book.category || "General"}]</span>
                </div>

                {/* Core Typography Asset Details */}
                <h3 className="text-base font-medium tracking-tight text-[#111827] line-clamp-2 mb-1">
                  {book.title}
                </h3>
                <p className="text-[#64748b] text-xs font-mono">{book.author}</p>
              </div>

              {/* Price Row & Action Trigger Button */}
              <div className="space-y-4 pt-4 border-t border-[#f1f5f9] mt-6">
                <div className="flex items-baseline gap-2">
                  <span className="font-sans font-bold text-sm text-[#111827]">₹{book.price || 299}</span>
                  {book.oldPrice && (
                    <span className="text-xs font-mono text-[#94a3b8] line-through">₹{book.oldPrice}</span>
                  )}
                </div>
                
                <button className="w-full py-2 bg-[#111827] hover:bg-[#1f2937] text-white font-mono text-[10px] tracking-widest uppercase rounded transition-all duration-150">
                  [ Add to Order ]
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Fallback boundary handle empty array instances */}
        {books.length === 0 && (
          <div className="border border-dashed border-[#e2e8f0] rounded p-12 text-center font-mono text-xs text-[#64748b]">
            No inventory instances are registered on the central database network.
          </div>
        )}

      </main>
    </div>
  );
};

export default Home;