import type { Article } from '../types/article';

const BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';

export async function fetchArticles(): Promise<Article[]> {
  const res = await fetch(`${BASE}/api/articles`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function fetchArticle(id: number): Promise<Article> {
  const res = await fetch(`${BASE}/api/articles/${id}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}
