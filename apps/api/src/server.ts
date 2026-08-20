import cors from 'cors';
import express from 'express';

const app = express();
const port = Number(process.env.PORT ?? 4000);

app.use(cors());
app.use(express.json());

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok', service: 'ecommerce-api' });
});

app.get('/api/products', (_request, response) => {
  response.json([
    { id: '1', name: 'Linen Shirt', category: 'Fashion', price: 18.5, currency: 'BHD', emoji: '👕' },
    { id: '2', name: 'Ceramic Coffee Set', category: 'Home', price: 12.0, currency: 'BHD', emoji: '☕' },
    { id: '3', name: 'Leather Wallet', category: 'Accessories', price: 9.75, currency: 'BHD', emoji: '👛' },
    { id: '4', name: 'Wireless Headphones', category: 'Electronics', price: 29.9, currency: 'BHD', emoji: '🎧' },
  ]);
});

app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});
