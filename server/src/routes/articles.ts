import { Router } from 'express';
import { articles } from '../data/articles.js';

const router = Router();

router.get('/api/articles', (_req, res) => {
  res.json(articles);
});

router.get('/api/articles/:id', (req, res) => {
  const a = articles.find(x => x.id === Number(req.params.id));
  if (!a) {
    res.status(404).json({ error: 'Not found' });
    return;
  }
  res.json(a);
});

export default router;
