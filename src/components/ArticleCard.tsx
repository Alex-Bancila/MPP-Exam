import type { Article } from '../types/article';

interface Props {
  article: Article;
  displayTitle: string;
  displayTagline: string;
  displayCategory: string;
  selected: boolean;
  onClick: () => void;
}

export default function ArticleCard({ article, displayTitle, displayTagline, displayCategory, selected, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-4 py-3 border-l-4 transition-colors duration-150 ${
        selected
          ? 'border-red-600 bg-gray-800'
          : 'border-transparent hover:border-red-900 hover:bg-gray-900'
      }`}
    >
      <span className="block text-xs font-semibold uppercase tracking-widest text-red-700 mb-0.5">
        {displayCategory}
      </span>
      <span className="block text-sm font-semibold text-gray-100 leading-snug mb-1">
        {displayTitle}
      </span>
      <span className="block text-xs text-gray-500 mb-1">
        {new Date(article.date).toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        })}
      </span>
      <span className="block text-xs text-gray-400 leading-relaxed line-clamp-2">
        {displayTagline}
      </span>
    </button>
  );
}
