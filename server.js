const express = require('express');
const path = require('path');
const db = require('./src/database');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// API Endpoint for products
app.get('/api/products', (req, res) => {
    const sql = "SELECT * FROM products";
    db.all(sql, [], (err, rows) => {
        if (err) {
            res.status(400).json({"error": err.message});
            return;
        }
        // Transform rows to match the expected frontend format
        // 'image_url' -> 'image'
        // 'colors' -> array
        const products = rows.map(row => ({
            ...row,
            image: row.image_url,
            colors: row.colors ? row.colors.split(',') : undefined
        }));
        res.json(products);
    });
});

// API Endpoint for articles (optional but good practice)
app.get('/api/articles', (req, res) => {
    const sql = "SELECT * FROM articles";
    db.all(sql, [], (err, rows) => {
        if (err) {
            res.status(400).json({"error": err.message});
            return;
        }
        res.json(rows);
    });
});

app.get('/api/articles/:slug', (req, res) => {
    const sql = "SELECT * FROM articles WHERE slug = ?";
    db.get(sql, [req.params.slug], (err, row) => {
        if (err) {
            res.status(400).json({"error": err.message});
            return;
        }
        if (row) {
            res.json(row);
        } else {
            res.status(404).json({"message": "Article not found"});
        }
    });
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
