const express = require('express');
const { v4: uuidv4 } = require('uuid');
const router = express.Router();
const products = [];
router.post('/', (req, res) => {
  const { name, description, price } = req.body;
  if (!name || price == null) return res.status(400).json({ error: 'name and price required' });
  const product = { id: uuidv4(), name, description: description || '', price };
  products.push(product);
  res.status(201).json(product);
});
router.get('/', (req, res) => {
  const q = (req.query.q || '').toLowerCase();
  if (q) {
    const filtered = products.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    return res.json(filtered);
  }
  res.json(products);
});
router.get('/:id', (req, res) => {
  const p = products.find(x => x.id === req.params.id);
  if (!p) return res.status(404).json({ error: 'not found' });
  res.json(p);
});
router.put('/:id', (req, res) => {
  const p = products.find(x => x.id === req.params.id);
  if (!p) return res.status(404).json({ error: 'not found' });
  const { name, description, price } = req.body;
  if (name !== undefined) p.name = name;
  if (description !== undefined) p.description = description;
  if (price !== undefined) p.price = price;
  res.json(p);
});
router.delete('/:id', (req, res) => {
  const idx = products.findIndex(x => x.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'not found' });
  products.splice(idx, 1);
  res.status(204).send();
});
module.exports = router;
POST /products
{
  "name": "Laptop",
  "description": "Good one",
  "price": 50000
}
GET /products
GET /products?q=laptop
GET /products/:id
PUT /products/:id
DELETE /products/:id
