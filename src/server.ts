import express from 'express';
import path from 'path';

const app = express();
const port = 3000;


app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Calculator REST API
app.post('/api/calculate', (req, res) => {
  const { a, b, op } = req.body;
  let result;
  switch (op) {
    case 'add':
      result = a + b;
      break;
    case 'subtract':
      result = a - b;
      break;
    case 'multiply':
      result = a * b;
      break;
    case 'divide':
      result = b !== 0 ? a / b : 'Error: Division by zero';
      break;
    default:
      result = 'Error: Unknown operation';
  }
  res.json({ result });
});

app.listen(port, () => {
  console.log(`Calculator UI running at http://localhost:${port}`);
});
