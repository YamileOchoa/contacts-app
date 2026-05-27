import { Router } from 'express';
import { pool } from './db.js';

const router = Router();

router.get('/', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM contacts ORDER BY created_at DESC');
  res.json(rows);
});

router.get('/:id', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM contacts WHERE id = $1', [req.params.id]);
  if (!rows[0]) return res.status(404).json({ error: 'No encontrado' });
  res.json(rows[0]);
});

router.post('/', async (req, res) => {
  const { name, email, phone, address } = req.body;
  if (!name) return res.status(400).json({ error: 'name es requerido' });
  const { rows } = await pool.query(
    'INSERT INTO contacts (name, email, phone, address) VALUES ($1,$2,$3,$4) RETURNING *',
    [name, email, phone, address]
  );
  res.status(201).json(rows[0]);
});

router.put('/:id', async (req, res) => {
  const { name, email, phone, address } = req.body;
  const { rows } = await pool.query(
    'UPDATE contacts SET name=$1, email=$2, phone=$3, address=$4 WHERE id=$5 RETURNING *',
    [name, email, phone, address, req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: 'No encontrado' });
  res.json(rows[0]);
});

router.delete('/:id', async (req, res) => {
  await pool.query('DELETE FROM contacts WHERE id = $1', [req.params.id]);
  res.json({ message: 'Eliminado' });
});

export default router;
