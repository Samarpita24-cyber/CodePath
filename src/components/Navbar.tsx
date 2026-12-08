import { useEffect, useState } from 'react';
import { BookMarked, Menu, X } from 'lucide-react';
import { PageId } from '../types';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'library', label: 'Library' },
  { id: 'practice', label: 'Practice' },
  { id: 'journey', label: 'Journey' },
  { id: 'interviews', label: 'Interviews' },
  { id: 'progress', label: 'My Progress' }
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [drawerOpen]);

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    setDrawerOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#FFF8EA]/95 backdrop-blur-sm border-b-2 border-[#243047]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4169E1] rounded-lg"
          >
            <span className="w-9 h-9 rounded-xl bg-[#4169E1] border-2 border-[#243047] shadow-[0_2px_0_#243047] flex items-center justify-center text-white group-hover:-translate-y-0.5 transition-transform">
              <BookMarked className="w-5 h-5" />
            </span>
            <span className="font-display text-xl font-extrabold tracking-tight text-[#243047]">
              CODEPATH
            </span>
          </button>

          {/* Zone 2: Desktop Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4169E1] rounded ${
                    isActive
                      ? 'text-[#4169E1]'
                      : 'text-[#243047]/80 hover:text-[#243047]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-0.5 h-[3px] rounded-full bg-[#4169E1]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() =>
                handleSelect(currentPage === 'library' ? 'practice' : 'library')
              }
              className="hidden sm:inline-flex items-center justify-center storybook-btn-primary px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
            >
              {currentPage === 'library' ? 'Start Quiz' : 'Start Learning'}
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="lg:hidden w-11 h-11 rounded-xl bg-white border-2 border-[#243047]/20 flex items-center justify-center text-[#243047] hover:bg-[#FFF3D4] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex justify-end bg-[#243047]/45 backdrop-blur-xs"
          onClick={() => setDrawerOpen(false)}
        >
          <aside
            aria-label="Mobile navigation"
            className="w-72 max-w-[85vw] h-full bg-[#FFF8EA] border-l-2 border-[#243047] p-6 flex flex-col justify-between shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-5 mb-5 border-b border-[#243047]/12">
                <span className="font-display text-lg font-extrabold text-[#243047]">
                  CODEPATH Menu
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-10 h-10 rounded-xl bg-white border-2 border-[#243047]/15 flex items-center justify-center text-[#243047] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-1.5">
                {NAV_ITEMS.map((item) => {
                  const isActive = currentPage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelect(item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#4169E1] text-white border-2 border-[#243047] shadow-[0_2px_0_#243047]'
                          : 'text-[#243047] hover:bg-[#F6ECD6]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="pt-5 border-t border-[#243047]/12">
              <button
                type="button"
                onClick={() => handleSelect('library')}
                className="w-full storybook-btn-warm py-3 px-4 rounded-xl text-sm font-bold text-center cursor-pointer"
              >
                Explore Programming Library
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
