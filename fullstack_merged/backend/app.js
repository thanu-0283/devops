const express = require('express');
const bodyParser = require('body-parser');
const productsRouter = require('./routes/products');
const app = express();
const PORT = process.env.PORT || 4000;
app.use(bodyParser.json());
app.use('/api/products', productsRouter);
app.get('/', (req, res) => res.json({ message: 'Product Catalog Backend running' }));
if (require.main === module) {
  app.listen(PORT, () => console.log(`Backend listening on ${PORT}`));
}
module.exports = app;
