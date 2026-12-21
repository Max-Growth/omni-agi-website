import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandName } from './BrandName';
import type { ModalType, PageRoute } from '../data/platformData';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenModal: (modal: ModalType) => void;
}

const MENU_LINKS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: 'home' },
  { label: 'About', route: 'about' },
  { label: 'FAQ', route: 'faq' },
  { label: 'Privacy Policy', route: 'privacy' },
  { label: 'Terms of Service', route: 'terms' },
];

export function Navbar({ currentPage, onNavigate, onOpenModal }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleLinkClick = (route: PageRoute) => {
    setMenuOpen(false);
    onNavigate(route);
  };

  return (
    <>
      {/* Floating Pill Header */}
      <div className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5 pointer-events-none">
        <header className="pointer-events-auto mx-auto flex h-14 max-w-5xl items-center justify-between gap-6 rounded-full border border-[#272727] bg-black/75 px-5 backdrop-blur-xl sm:h-16 sm:px-7">
          {/* Brand text only — no extra icon */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="text-lg font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-xl cursor-pointer"
          >
            <BrandName />
          </button>

          {/* Desktop concise links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium"
          >
            {MENU_LINKS.map((link) => {
              const active = currentPage === link.route;
              return (
                <button
                  key={link.route}
                  type="button"
                  onClick={() => handleLinkClick(link.route)}
                  className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right action: Desktop Get App pill / Mobile hamburger button */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => onOpenModal('get-app')}
              className="btn-primary-pill hidden md:inline-flex h-10 px-5 text-sm"
            >
              Get App
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="slide-out-menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#272727] bg-black/80 text-white transition-colors hover:border-[#52525B] md:hidden cursor-pointer"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </header>
      </div>

      {/* Mobile Slide-Out Menu — STRICTLY 5 links + standalone white pill Get App button */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <button
            type="button"
            aria-label="Close menu backdrop"
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 h-full w-full bg-black/80 backdrop-blur-sm"
          />

          <div
            id="slide-out-menu"
            className="animate-drawer-slide relative ml-auto flex h-full w-full max-w-[300px] flex-col border-l border-[#1F1F1F] bg-[#050505] px-6 py-6"
          >
            <div className="flex items-center justify-between border-b border-[#1F1F1F] pb-5">
              <button
                type="button"
                onClick={() => handleLinkClick('home')}
                className="text-lg font-semibold cursor-pointer"
              >
                <BrandName />
              </button>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#272727] text-white hover:border-[#52525B] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav
              aria-label="Mobile menu links"
              className="mt-8 flex flex-1 flex-col gap-2"
            >
              {MENU_LINKS.map((link) => {
                const active = currentPage === link.route;
                return (
                  <button
                    key={link.route}
                    type="button"
                    onClick={() => handleLinkClick(link.route)}
                    className={`flex min-h-[48px] w-full items-center rounded-xl px-3 py-3 text-left text-base font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#141414] text-white'
                        : 'text-[#A1A1AA] hover:bg-[#0E0E0E] hover:text-white'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </nav>

            <div className="border-t border-[#1F1F1F] pt-6">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenModal('get-app');
                }}
                className="btn-primary-pill h-12 w-full px-6 text-sm"
              >
                Get App
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
