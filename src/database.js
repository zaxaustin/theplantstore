const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const productsData = require('../public/data/products.js');

const dbPath = path.resolve(__dirname, '../plantstore.db');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        initDb();
    }
});

function initDb() {
    db.serialize(() => {
        // Products Table
        db.run(`CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            description TEXT,
            category TEXT NOT NULL,
            price REAL NOT NULL,
            stock INTEGER NOT NULL DEFAULT 0,
            image_url TEXT,
            sunlight TEXT,
            water TEXT,
            space TEXT,
            dimensions TEXT,
            colors TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);

        // Product Tags
        db.run(`CREATE TABLE IF NOT EXISTS product_tags (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            tag_name TEXT NOT NULL UNIQUE
        )`);

        db.run(`CREATE TABLE IF NOT EXISTS product_tag_link (
            product_id INTEGER,
            tag_id INTEGER,
            PRIMARY KEY (product_id, tag_id),
            FOREIGN KEY(product_id) REFERENCES products(id) ON DELETE CASCADE,
            FOREIGN KEY(tag_id) REFERENCES product_tags(id) ON DELETE CASCADE
        )`);

        // Customers
        db.run(`CREATE TABLE IF NOT EXISTS customers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            full_name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            phone TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);

        // Orders
        db.run(`CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            customer_id INTEGER,
            total REAL NOT NULL,
            status TEXT DEFAULT 'pending',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY(customer_id) REFERENCES customers(id)
        )`);

        // Order Items
        db.run(`CREATE TABLE IF NOT EXISTS order_items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            order_id INTEGER,
            product_id INTEGER,
            quantity INTEGER NOT NULL,
            price_each REAL NOT NULL,
            FOREIGN KEY(order_id) REFERENCES orders(id) ON DELETE CASCADE,
            FOREIGN KEY(product_id) REFERENCES products(id)
        )`);

        // Articles
        db.run(`CREATE TABLE IF NOT EXISTS articles (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            body TEXT NOT NULL,
            category TEXT,
            image_url TEXT,
            slug TEXT UNIQUE,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);

        seedData();
    });
}

function seedData() {
    db.get("SELECT count(*) as count FROM products", (err, row) => {
        if (err) return console.error(err.message);
        if (row.count === 0) {
            console.log("Seeding products...");
            const insert = db.prepare(`INSERT INTO products (name, description, category, price, image_url, sunlight, water, space, dimensions, colors) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);

            productsData.forEach(p => {
                insert.run(
                    p.name,
                    p.description,
                    p.category,
                    p.price,
                    p.image,
                    p.sunlight || null,
                    p.water || null,
                    p.space || null,
                    p.dimensions || null,
                    p.colors ? p.colors.join(',') : null
                );
            });
            insert.finalize();
        }
    });

    // Seed Articles
    db.get("SELECT count(*) as count FROM articles", (err, row) => {
        if (err) return console.error(err.message);
        if (row.count === 0) {
            console.log("Seeding articles...");
            const articles = [
                {
                    title: "How to Keep Plants Alive in a NYC Apartment",
                    slug: "nyc-tips", // matching the static file concept
                    body: "Dealing with low light, radiators, and drafty windows? Here is your survival guide...",
                    category: "indoor care"
                },
                {
                    title: "Bonsai for Beginners",
                    slug: "bonsai-basics",
                    body: "<p>Bonsai is the art of growing ornamental, artificially dwarfed varieties of trees and shrubs in pots. It is not a genetically dwarf tree, but a normal tree kept small through pruning and confinement.</p><h3>Placement</h3><p>Most bonsai are outdoor trees. They need the changing seasons. Only tropical species like Ficus can survive indoors year-round.</p><h3>Watering</h3><p>Never let the root ball dry out completely, but don't let it sit in water. Water when the top soil feels slightly dry.</p>",
                    category: "bonsai"
                },
                {
                    title: "Watering 101",
                    slug: "watering-101",
                    body: "<p>Watering seems simple, but it's where most new plant parents go wrong.</p><h3>The Finger Test</h3><p>Stick your finger about an inch into the soil. If it feels dry, it's time to water. If it's damp, wait a day or two.</p><h3>Drainage is Key</h3><p>Always use a pot with drainage holes. If your decorative pot doesn't have holes, keep the plant in its plastic nursery pot and place that inside the decorative one.</p>",
                    category: "indoor care"
                }
            ];

            const insert = db.prepare(`INSERT INTO articles (title, slug, body, category) VALUES (?, ?, ?, ?)`);
            articles.forEach(a => {
                insert.run(a.title, a.slug, a.body, a.category);
            });
            insert.finalize();
        }
    });
}

module.exports = db;
