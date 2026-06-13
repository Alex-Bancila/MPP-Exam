import { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import ArticleList from './components/ArticleList';
import ArticleDetail from './components/ArticleDetail';
import { fetchArticles } from './services/api';
import { translateText, translateParagraphs } from './services/translate';
import type { Article } from './types/article';
import type { Language } from './services/translate';

interface TranslatedMeta {
  title: string;
  tagline: string;
  category: string;
}

interface UIStrings {
  headerTitle: string;
  headerSubtitle: string;
  articlesLabel: string;
}

// Source strings with their origin language so MyMemory gets the right pair
const SRC_UI = {
  headerTitle:    { text: 'Teoria Transpiratiei',                    from: 'ro' as Language },
  headerSubtitle: { text: 'Publicatia Studentimii Transpirate',      from: 'ro' as Language },
  articlesLabel:  { text: 'Articles',                                 from: 'en' as Language },
};

// English translations of the Romanian source strings (shown on initial load)
const DEFAULT_UI: UIStrings = {
  headerTitle:    'Theory of Perspiration',
  headerSubtitle: 'Publication of Sweating Students',
  articlesLabel:  'Articles',
};

export default function App() {
  const [articles, setArticles]             = useState<Article[]>([]);
  const [articlesLoading, setArticlesLoading] = useState(true);
  const [articlesError, setArticlesError]   = useState<string | null>(null);

  const [currentLang, setCurrentLang]   = useState<Language>('en');
  const [selectedId, setSelectedId]     = useState<number>(0);

  const [uiStrings, setUiStrings]       = useState<UIStrings>(DEFAULT_UI);
  const [translatedMeta, setTranslatedMeta] = useState<Record<number, TranslatedMeta>>({});
  const [listTranslating, setListTranslating] = useState(false);

  const [translatedBody, setTranslatedBody] = useState<string>('');
  const [bodyLoading, setBodyLoading]   = useState(false);

  const listReqId = useRef(0);
  const bodyReqId = useRef(0);
  const uiReqId   = useRef(0);

  // Fetch articles on mount
  useEffect(() => {
    fetchArticles()
      .then(data => {
        setArticles(data);
        setSelectedId(data[0]?.id ?? 0);
        setTranslatedBody(data[0]?.body ?? '');
      })
      .catch(e => setArticlesError(e.message))
      .finally(() => setArticlesLoading(false));
  }, []);

  // Translate all UI strings + article list meta when language changes
  useEffect(() => {
    // UI header strings are sourced from Romanian — always translate them,
    // including when the target is English (ro → en is a real translation).
    const myUiReqId = ++uiReqId.current;
    Promise.all([
      translateText(SRC_UI.headerTitle.text,    currentLang, SRC_UI.headerTitle.from),
      translateText(SRC_UI.headerSubtitle.text, currentLang, SRC_UI.headerSubtitle.from),
      translateText(SRC_UI.articlesLabel.text,  currentLang, SRC_UI.articlesLabel.from),
    ]).then(([headerTitle, headerSubtitle, articlesLabel]) => {
      if (uiReqId.current !== myUiReqId) return;
      setUiStrings({ headerTitle, headerSubtitle, articlesLabel });
    });

    // Article content is already in English — no translation needed for English.
    if (currentLang === 'en') {
      setTranslatedMeta({});
      setListTranslating(false);
      return;
    }

    if (articles.length === 0) return;

    // Translate article list meta (title, tagline, category per article)
    const reqId = ++listReqId.current;
    setListTranslating(true);
    Promise.all(
      articles.map(async (a) => {
        const [title, tagline, category] = await Promise.all([
          translateText(a.title,    currentLang),
          translateText(a.tagline,  currentLang),
          translateText(a.category, currentLang),
        ]);
        return { id: a.id, title, tagline, category };
      }),
    ).then((results) => {
      if (reqId !== listReqId.current) return;
      const map: Record<number, TranslatedMeta> = {};
      results.forEach(r => { map[r.id] = { title: r.title, tagline: r.tagline, category: r.category }; });
      setTranslatedMeta(map);
      setListTranslating(false);
    });
  }, [currentLang, articles]);

  // Translate body when selected article or language changes
  useEffect(() => {
    if (articles.length === 0 || selectedId === 0) return;
    const article = articles.find(a => a.id === selectedId);
    if (!article) return;
    if (currentLang === 'en') {
      setTranslatedBody(article.body);
      setBodyLoading(false);
      return;
    }
    const reqId = ++bodyReqId.current;
    setBodyLoading(true);
    translateParagraphs(article.body, currentLang).then((body) => {
      if (reqId !== bodyReqId.current) return;
      setTranslatedBody(body);
      setBodyLoading(false);
    });
  }, [selectedId, currentLang, articles]);

  const [sidebarOpen, setSidebarOpen] = useState(false);

  function handleSelect(id: number) {
    setSelectedId(id);
    setSidebarOpen(false); // close sidebar on mobile after selecting
  }

  if (articlesLoading) {
    return (
      <div className="h-screen bg-gray-950 flex items-center justify-center">
        <p className="text-gray-400 text-sm uppercase tracking-widest animate-pulse">Loading articles…</p>
      </div>
    );
  }

  if (articlesError) {
    return (
      <div className="h-screen bg-gray-950 flex items-center justify-center">
        <p className="text-red-500 text-sm uppercase tracking-widest">Failed to load articles: {articlesError}</p>
      </div>
    );
  }

  const selectedArticle  = articles.find(a => a.id === selectedId)!;
  const meta             = translatedMeta[selectedId];
  const displayTitle    = meta?.title    ?? selectedArticle.title;
  const displayTagline  = meta?.tagline  ?? selectedArticle.tagline;
  const displayCategory = meta?.category ?? selectedArticle.category;

  return (
    <div className="h-screen bg-gray-950 flex flex-col overflow-hidden">
      <Header
        currentLang={currentLang}
        onLangChange={setCurrentLang}
        translating={listTranslating || bodyLoading}
        title={uiStrings.headerTitle}
        subtitle={uiStrings.headerSubtitle}
        onMenuClick={() => setSidebarOpen(o => !o)}
      />

      <div className="flex flex-1 overflow-hidden relative">
        {/*
          Sidebar:
          - md+: always visible, fixed 320 px column
          - <md:  absolute overlay, shown only when sidebarOpen
        */}
        <div
          className={`
            flex flex-col shrink-0 h-full
            md:relative md:flex md:w-80
            absolute inset-y-0 left-0 z-20 w-full
            transition-transform duration-200
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          `}
        >
          <ArticleList
            articles={articles}
            translatedMeta={translatedMeta}
            articlesLabel={uiStrings.articlesLabel}
            selectedId={selectedId}
            onSelect={handleSelect}
            onClose={() => setSidebarOpen(false)}
          />
        </div>

        {/* Tap-outside overlay on mobile when sidebar is open */}
        {sidebarOpen && (
          <div
            className="md:hidden absolute inset-0 z-10 bg-black/50"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <ArticleDetail
          article={selectedArticle}
          displayTitle={displayTitle}
          displayTagline={displayTagline}
          displayCategory={displayCategory}
          displayBody={translatedBody}
          bodyLoading={bodyLoading}
          onShowList={() => setSidebarOpen(true)}
        />
      </div>
    </div>
  );
}
