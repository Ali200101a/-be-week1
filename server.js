const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// In-memory fake data store
let items = [
  { id: 1, name: 'Alpha' },
  { id: 2, name: 'Beta' }
];

// Read all items
app.get('/items', (req, res) => {
  res.type('application/json');
  res.status(200).json(items);
});

// Read single item
app.get('/items/:id', (req, res) => {
  const id = Number(req.params.id);
  const item = items.find(i => i.id === id);
  res.type('application/json');
  if (!item) return res.status(404).json({ error: 'Resource not found' });
  res.status(200).json(item);
});

// Create item
app.post('/items', (req, res) => {
  const { name } = req.body;
  res.type('application/json');
  if (!name) return res.status(400).json({ error: 'Missing name' });
  const id = items.length ? Math.max(...items.map(i => i.id)) + 1 : 1;
  const newItem = { id, name };
  items.push(newItem);
  res.status(201).json(newItem);
});

// Delete item (with simulated error test)
app.delete('/items/:id', (req, res) => {
  const idParam = req.params.id;
  const id = Number(idParam);
  res.type('application/json');

  // Simulate server error when id is 999
  if (idParam === '999') return res.status(500).json({ error: 'Simulated delete error' });

  const idx = items.findIndex(i => i.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Resource not found' });
  items.splice(idx, 1);
  res.status(200).json({ message: 'Deleted' });
});

// Modify item (with simulated error test)
app.put('/items/:id', (req, res) => {
  const idParam = req.params.id;
  const id = Number(idParam);
  const { name } = req.body;
  res.type('application/json');

  // Simulate server error when id is 888
  if (idParam === '888') return res.status(500).json({ error: 'Simulated update error' });

  const item = items.find(i => i.id === id);
  if (!item) return res.status(404).json({ error: 'Resource not found' });
  if (!name) return res.status(400).json({ error: 'Missing name' });
  item.name = name;
  res.status(200).json(item);
});

// 404 for unknown routes/resources
app.use((req, res) => {
  res.type('application/json');
  res.status(404).json({ error: 'Not Found' });
});

app.listen(port, () => {
  console.log(`Fake REST API listening on port ${port}`);
});
