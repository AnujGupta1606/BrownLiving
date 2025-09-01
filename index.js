import express from 'express';

const app = express();
app.use(express.json());

const products = [
  { id: 1, name: 'Eco Toothbrush', price: 100 },
  { id: 2, name: 'Reusable Bag', price: 150 },
  { id: 3, name: 'Bamboo Straw', price: 50 }
];

app.get('/products', (req, res) => {
  res.json(products);
});

app.post('/cart', (req, res) => {
  const { productId, quantity } = req.body;
  const product = products.find(p => p.id === productId);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  if (!quantity || quantity < 1) {
    return res.status(400).json({ error: 'Invalid quantity' });
  }
  const totalPrice = product.price * quantity;
  res.json({ productId, quantity, totalPrice });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
