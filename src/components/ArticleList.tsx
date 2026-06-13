import type { Article } from '../types/article';
import ArticleCard from './ArticleCard';

interface TranslatedMeta {
  title: string;
  tagline: string;
  category: string;
}

interface Props {
  articles: Article[];
  translatedMeta: Record<number, TranslatedMeta>;
  articlesLabel: string;
  selectedId: number;
  onSelect: (id: number) => void;
  onClose: () => void;
}

export default function ArticleList({ articles, translatedMeta, articlesLabel, selectedId, onSelect, onClose }: Props) {
  return (
    <aside className="w-full md:w-80 shrink-0 flex flex-col h-full border-r border-gray-800 overflow-y-auto scrollbar-hide bg-gray-950">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800">
        <span className="text-xs uppercase tracking-widest text-gray-600 font-semibold">
          {articlesLabel} — {articles.length}
        </span>
        {/* Close button — only visible on mobile */}
        <button
          onClick={onClose}
          className="md:hidden text-gray-600 hover:text-gray-300 transition-colors p-1"
          aria-label="Close article list"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
      <div className="divide-y divide-gray-800/60">
        {articles.map((a) => (
          <ArticleCard
            key={a.id}
            article={a}
            displayTitle={translatedMeta[a.id]?.title ?? a.title}
            displayTagline={translatedMeta[a.id]?.tagline ?? a.tagline}
            displayCategory={translatedMeta[a.id]?.category ?? a.category}
            selected={a.id === selectedId}
            onClick={() => onSelect(a.id)}
          />
        ))}
      </div>
    </aside>
  );
}
