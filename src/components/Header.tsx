import LanguageSelector from './LanguageSelector';
import type { Language } from '../services/translate';

interface Props {
  currentLang: Language;
  onLangChange: (lang: Language) => void;
  translating: boolean;
  title: string;
  subtitle: string;
  onMenuClick: () => void;
}

const Pentagram = ({ size = 52 }: { size?: number }) => (
  <svg
    width={size} height={size}
    viewBox="0 0 100 100"
    className="text-red-600 shrink-0"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <circle cx="50" cy="50" r="47" stroke="currentColor" strokeWidth="2.5" />
    <polygon
      points="50,6 61,39 96,39 68,60 79,93 50,72 21,93 32,60 4,39 39,39"
      stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.15"
    />
  </svg>
);

export default function Header({ currentLang, onLangChange, translating, title, subtitle, onMenuClick }: Props) {
  return (
    <header className="relative w-full bg-gray-950 border-b border-red-900 py-4 sm:py-6 px-4 sm:px-8 flex flex-col items-center gap-2">

      {/* Top-left: hamburger (mobile only) */}
      <button
        onClick={onMenuClick}
        className="md:hidden absolute top-4 left-4 p-2 text-gray-500 hover:text-red-500 transition-colors"
        aria-label="Toggle article list"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <line x1="3" y1="6"  x2="21" y2="6"  />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {/* Top-right: language selector */}
      <div className="absolute top-4 right-4 sm:right-6">
        <LanguageSelector current={currentLang} onChange={onLangChange} translating={translating} />
      </div>

      {/* Title row */}
      <div className="flex items-center gap-2 sm:gap-4">
        <Pentagram size={36} />
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-widest uppercase text-red-500 font-serif select-none transition-all duration-300 text-center">
          {title}
        </h1>
        <Pentagram size={36} />
      </div>

      <p className="text-red-800 text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] uppercase transition-all duration-300 text-center px-8">
        {subtitle} · Est. 2024
      </p>
    </header>
  );
}
