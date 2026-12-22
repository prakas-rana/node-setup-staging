const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// In-memory data (resets on restart)
let items = [{ id: 1, name: 'First item' }];
let nextId = 2;

const findItem = (id) => items.find((i) => i.id === Number(id));
const validName = (body) => typeof body?.name === 'string' && body.name.trim() !== '';

app.get('/', (req, res) => res.json({ message: 'API is running' }));

app.get('/health', (req, res) =>
  res.json({ status: 'ok', uptime: process.uptime() })
);

app.get('/items', (req, res) => res.json(items));

app.get('/items/:id', (req, res) => {
  const item = findItem(req.params.id);
  if (!item) return res.status(404).json({ error: 'Item not found' });
  res.json(item);
});

app.post('/items', (req, res) => {
  if (!validName(req.body)) return res.status(400).json({ error: 'name is required' });
  const item = { id: nextId++, name: req.body.name.trim() };
  items.push(item);
  res.status(201).json(item);
});

app.put('/items/:id', (req, res) => {
  const item = findItem(req.params.id);
  if (!item) return res.status(404).json({ error: 'Item not found' });
  if (!validName(req.body)) return res.status(400).json({ error: 'name is required' });
  item.name = req.body.name.trim();
  res.json(item);
});

app.delete('/items/:id', (req, res) => {
  const item = findItem(req.params.id);
  if (!item) return res.status(404).json({ error: 'Item not found' });
  items = items.filter((i) => i !== item);
  res.status(204).end();
});

// Unknown routes
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));

// Errors such as malformed JSON
app.use((err, req, res, next) =>
  res.status(err.status || 500).json({ error: err.message })
);

app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`Server running at http://localhost:${PORT}`);
});
