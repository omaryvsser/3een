import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, 'db.json');

const updates = {
    // Categories
    "products": {
        // Broken & Fixed
        "fa-1": "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=900", // Denim
        "hl-4": "https://placehold.co/600x400?text=Table+Lamp", // Lamp
        "hl-5": "https://images.unsplash.com/photo-1582037928769-181f2644ecb7?q=80&w=900", // Art
        "gr-1": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=900", // Olive Oil
        "pr-2": "https://placehold.co/600x400?text=Floral+Scent", // Floral
        "pr-4": "https://placehold.co/600x400?text=Citrus+Mist", // Citrus
        "pr-5": "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?q=80&w=900", // Rose

        // Sync from MockData (User provided working tbn0 links)
        "el-3": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyRHZ6moaTVAQ4J1Offui9CI7NYI8pM79XNA&s", // Drone
        "el-4": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHUaaar9AqkoomQ1zvGABgK2gxrhdFF6VV5w&s", // Hub
    },
    "categories": {
        "7": "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=900", // Gaming
        "2": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpWjx6voFl2NVaL8n3dyU6r6PurjIoakxiKg&s" // Electronics
    }
};

try {
    const rawData = fs.readFileSync(dbPath, 'utf8');
    const db = JSON.parse(rawData);

    let changed = 0;

    // Update Products
    if (db.products) {
        db.products = db.products.map(p => {
            if (updates.products[p.id]) {
                p.img = updates.products[p.id];
                changed++;
            }
            return p;
        });
    }

    // Update Categories
    if (db.categories) {
        db.categories = db.categories.map(c => {
            if (updates.categories[c.id]) {
                c.img = updates.categories[c.id];
                changed++;
            }
            return c;
        });
    }

    fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
    console.log(`Success: Updated ${changed} items in db.json`);

} catch (err) {
    console.error("Error updating db.json:", err);
}
