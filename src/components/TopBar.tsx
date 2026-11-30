import { NavSection } from '../types/game';
import { APP_TITLE, SCHOOL_NAME } from '../config/grade';

interface TopBarProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  onQuickPlay: () => void;
}

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'misi', label: 'Pilih Misi' },
  { id: 'hiburan', label: 'Zona Main' },
  { id: 'simulasi', label: 'Simulasi Lab' },
  { id: 'prestasi', label: 'Papan Bintang' },
];

export function TopBar({ activeSection, onNavigate, onQuickPlay }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 min-h-[70px] py-2 flex items-center justify-between gap-8">
        {/* Zone 1: Balanced title lockup */}
        <button
          type="button"
          onClick={() => onNavigate('beranda')}
          className="flex flex-col items-start text-left shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
        >
          <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900 leading-tight whitespace-nowrap">
            {APP_TITLE}
          </span>
          <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-blue-700 leading-tight whitespace-nowrap">
            {SCHOOL_NAME}
          </span>
        </button>

        {/* Zone 2: 5 clean single-line text nav links */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Navigasi Utama">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded ${
                  isActive
                    ? 'text-blue-700'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-blue-600 rounded-full"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA button */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onQuickPlay}
            className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 active:translate-y-px rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Mulai Main
          </button>
        </div>
      </div>

      {/* Compact single-row mobile/tablet nav bar */}
      <nav
        className="lg:hidden border-t border-slate-100 px-4 py-2 flex items-center justify-between gap-2 overflow-x-auto"
        aria-label="Navigasi Mobile"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
