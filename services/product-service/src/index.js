const express = require('express');

const app = express();
const PORT = process.env.PORT || 3002;

const products = [
  { id: 1, name: 'Keyboard', price: 1500 },
  { id: 2, name: 'Mouse', price: 700 },
  { id: 3, name: 'Monitor', "price": 6000 },
  { id: 4, name: 'speaker', "price": 6000 }
];

app.get('/products', (req, res) => {
  res.json(products);
});

app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`product-service listening on port ${PORT}`);
});
