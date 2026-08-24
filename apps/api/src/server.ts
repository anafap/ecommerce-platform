import cors from 'cors';
import express from 'express';
import { database } from './db.js';


const app = express();
const port = Number(process.env.PORT ?? 4000);

app.use(cors());
app.use(express.json());

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok', service: 'ecommerce-api' });
});

app.get('/api/products', async (_request, response) => {
  try {
    const result = await database.query(`
      SELECT
        id,
        name,
        category,
        description,
        price,
        currency,
        image_url,
        stock_quantity
      FROM products
      ORDER BY created_at DESC
    `);

    response.json(result.rows.map((product)=>({
      ...product,
      price : Number(product.price),
    }))
  );
  } catch (error) {
    console.error('Failed to load products:', error);
    response.status(500).json({
      error: 'Failed to load products',
    });
  }  
});


app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});
