import type { Article } from '../types/article';

interface Props {
  article: Article;
  displayTitle: string;
  displayTagline: string;
  displayCategory: string;
  displayBody: string;
  bodyLoading: boolean;
  onShowList: () => void;
}

export default function ArticleDetail({
  article,
  displayTitle,
  displayTagline,
  displayCategory,
  displayBody,
  bodyLoading,
  onShowList,
}: Props) {
  const paragraphs = displayBody.split('\n\n');
  const before = paragraphs.slice(0, 1);          // first paragraph above the image
  const paired = paragraphs[1] ?? null;            // paragraph shown beside the image
  const after  = paragraphs.slice(2);              // remaining paragraphs below

  return (
    <main className="flex-1 overflow-y-auto scrollbar-hide">
      {/* Mobile: back-to-list button */}
      <button
        onClick={onShowList}
        className="md:hidden flex items-center gap-2 w-full px-4 py-2.5 bg-gray-900 border-b border-gray-800 text-xs text-red-500 font-semibold uppercase tracking-widest hover:bg-gray-800 transition-colors"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
        Articles
      </button>

      <div className="px-5 sm:px-8 lg:px-10 py-6 sm:py-8 w-full">
        {/* Category badge */}
        <span className="inline-block text-xs font-bold uppercase tracking-widest text-red-700 mb-3 border border-red-900 px-2 py-0.5">
          {displayCategory}
        </span>

        {/* Title */}
        <h2 className="text-2xl sm:text-3xl font-black text-gray-100 leading-tight mb-4 font-serif">
          {displayTitle}
        </h2>

        {/* Tagline */}
        <p className="text-base italic text-gray-400 mb-5 border-l-2 border-red-800 pl-4">
          {displayTagline}
        </p>

        {/* Byline */}
        <div className="flex items-center gap-3 text-xs text-gray-600 mb-8 pb-6 border-b border-gray-800">
          <span className="text-gray-400 font-semibold">{article.author}</span>
          <span>·</span>
          <span>
            {new Date(article.date).toLocaleDateString('en-GB', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </span>
        </div>

        {bodyLoading ? (
          <div className="space-y-3 animate-pulse">
            <div className="w-full aspect-video bg-gray-800 rounded mb-6" />
            {[100, 88, 94, 80, 96, 70, 90, 84].map((w, i) => (
              <div key={i} className="h-3 bg-gray-800 rounded" style={{ width: `${w}%` }} />
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            {/* First paragraph — above the image */}
            {before.map((p, i) => (
              <p key={i} className="text-gray-300 leading-relaxed text-[15px]">{p}</p>
            ))}

            {/*
              Image + second paragraph in a responsive two-column grid.
              ≥ lg (1024 px viewport / ~700 px detail panel): side by side.
              <  lg: image full-width, paragraph below.
            */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
              <img
                src={article.imageUrl}
                alt=""
                className="w-full aspect-[4/3] object-cover rounded-sm"
              />
              {paired && (
                <p className="text-gray-300 leading-relaxed text-[15px]">{paired}</p>
              )}
            </div>

            {/* Remaining paragraphs */}
            {after.map((p, i) => (
              <p key={i} className="text-gray-300 leading-relaxed text-[15px]">{p}</p>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
