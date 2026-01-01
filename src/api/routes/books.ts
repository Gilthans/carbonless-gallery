import { Router } from 'express';
import type { Pool } from 'pg';

export function bookRoutes(db: Pool): Router {
  const r = Router();

  r.get('/books', async (req, res) => {
    const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';
    const { rows } = q
      ? await db.query(
          'SELECT * FROM books WHERE title ILIKE $1 OR author ILIKE $1 ORDER BY title LIMIT 50',
          ['%' + q + '%'],
        )
      : await db.query('SELECT * FROM books ORDER BY title LIMIT 50');
    res.json(rows);
  });

  r.get('/books/:id', async (req, res) => {
    const { rows } = await db.query('SELECT * FROM books WHERE id = $1', [req.params.id]);
    if (!rows[0]) {
      res.status(404).json({ error: 'no such book' });
      return;
    }
    res.json(rows[0]);
  });

  r.post('/books', async (req, res) => {
    const { title, author, isbn } = req.body ?? {};
    if (typeof title !== 'string' || typeof author !== 'string') {
      res.status(400).json({ error: 'title and author are required' });
      return;
    }
    const { rows } = await db.query(
      'INSERT INTO books (title, author, isbn) VALUES ($1, $2, $3) RETURNING *',
      [title, author, typeof isbn === 'string' ? isbn : null],
    );
    res.status(201).json(rows[0]);
  });

  r.delete('/books/:id', async (req, res) => {
    const { rows } = await db.query(
      'SELECT 1 FROM loans WHERE book_id = $1 AND returned_at IS NULL',
      [req.params.id],
    );
    if (rows.length > 0) {
      res.status(409).json({ error: 'the book is on loan' });
      return;
    }
    await db.query('DELETE FROM books WHERE id = $1', [req.params.id]);
    res.status(204).end();
  });

  return r;
}
