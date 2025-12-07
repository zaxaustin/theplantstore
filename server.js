const express = require('express');
const path = require('path');
const products = require('./public/data/products.js');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// API Endpoint for products
app.get('/api/products', (req, res) => {
    res.json(products);
});

// Fallback for SPA (though we are using multi-page, this is good practice or strictly for 404s)
// For now, let's just log requests
app.use((req, res, next) => {
    console.log(`Request: ${req.method} ${req.url}`);
    next();
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
