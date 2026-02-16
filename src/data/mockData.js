// Mock data for sales slider
export const salesData = [
    {
        id: 1,
        title: "Summer Sale",
        discount: "50% OFF",
        desc: "Don't compromise on style! Get flat 50% off for new arrivals.",
        bg: "bg-gradient-to-r from-pink-500 to-rose-500",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZ_LghKHnf4e_3AO2YF9Kc1Edyhj9IRidH1w&s"
    },
    {
        id: 2,
        title: "Winter Collection",
        discount: "30% OFF",
        desc: "New Winter Collection is here. Grab your favorites now.",
        bg: "bg-gradient-to-r from-blue-500 to-cyan-500",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCTeCLUOsNeEPmLnhPHeRsVl42PV5BlcJHpQ&s"
    },
    {
        id: 3,
        title: "Popular Items",
        discount: "20% OFF",
        desc: "Get the best selling items of the season at a discounted price.",
        bg: "bg-gradient-to-r from-yellow-400 to-orange-500",
        img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop"
    }
];

// Categories for the grid
export const categoriesData = [
    { id: 1, title: "Mobile Phones", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGC6yT8GZ1-dfVHJ-VRD5EonXUuUAzRA0X3w&s", link: "mobile-phones" },
    { id: 2, title: "Electronics", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpWjx6voFl2NVaL8n3dyU6r6PurjIoakxiKg&s", link: "electronics" },
    { id: 3, title: "Fashion", img: "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2071&auto=format&fit=crop", link: "fashion" },
    { id: 4, title: "Home & Living", img: "https://images.unsplash.com/photo-1484101403633-562f891dc89a?q=80&w=2074&auto=format&fit=crop", link: "home-living" },
    { id: 5, title: "Grocery", img: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1974&auto=format&fit=crop", link: "grocery" },
    { id: 6, title: "Perfumes", img: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1904&auto=format&fit=crop", link: "perfumes" },
    { id: 7, title: "Gaming", img: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=900", link: "gaming" },
    { id: 8, title: "Laptops", img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=2071&auto=format&fit=crop", link: "laptops" }
];

// All products with category slugs for filtering
export const allProducts = [
    // Mobile Phones
    { id: "mp-1", name: "iPhone 15 Pro", price: 1199, category: "Mobile Phones", categorySlug: "mobile-phones", img: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=2070&auto=format&fit=crop", orders: 542 },
    { id: "mp-2", name: "Samsung Galaxy S24", price: 999, category: "Mobile Phones", categorySlug: "mobile-phones", img: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?q=80&w=2071&auto=format&fit=crop", orders: 421 },
    { id: "mp-3", name: "Google Pixel 8", price: 799, category: "Mobile Phones", categorySlug: "mobile-phones", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDZgOM3MoJ7UnXbizd7CGHAIwaRZEKnnhm-g&s", orders: 318 },
    { id: "mp-4", name: "OnePlus 12", price: 899, category: "Mobile Phones", categorySlug: "mobile-phones", img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=2000&auto=format&fit=crop", orders: 276 },
    { id: "mp-5", name: "Xiaomi 14 Ultra", price: 749, category: "Mobile Phones", categorySlug: "mobile-phones", img: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?q=80&w=2036&auto=format&fit=crop", orders: 198 },

    // Electronics
    { id: "el-1", name: "4K Smart TV 55\"", price: 499, category: "Electronics", categorySlug: "electronics", img: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?q=80&w=2070&auto=format&fit=crop", orders: 156 },
    { id: "el-2", name: "Bluetooth Speaker", price: 89, category: "Electronics", categorySlug: "electronics", img: "https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?q=80&w=2021&auto=format&fit=crop", orders: 342 },
    { id: "el-3", name: "Drone 4K Camera", price: 799, category: "Electronics", categorySlug: "electronics", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyRHZ6moaTVAQ4J1Offui9CI7NYI8pM79XNA&s", orders: 89 },
    { id: "el-4", name: "Smart Home Hub", price: 129, category: "Electronics", categorySlug: "electronics", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHUaaar9AqkoomQ1zvGABgK2gxrhdFF6VV5w&s", orders: 210 },
    { id: "el-5", name: "Wireless Earbuds", price: 149, category: "Electronics", categorySlug: "electronics", img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=1932&auto=format&fit=crop", orders: 567 },

    // Fashion
    { id: "fa-1", name: "Men's Denim Jacket", price: 79, category: "Fashion", categorySlug: "fashion", img: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=900", orders: 123 },
    { id: "fa-2", name: "Summer Floral Dress", price: 59, category: "Fashion", categorySlug: "fashion", img: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1946&auto=format&fit=crop", orders: 345 },
    { id: "fa-3", name: "Running Sneakers", price: 110, category: "Fashion", categorySlug: "fashion", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop", orders: 678 },
    { id: "fa-4", name: "Classic Wristwatch", price: 150, category: "Fashion", categorySlug: "fashion", img: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=1999&auto=format&fit=crop", orders: 56 },
    { id: "fa-5", name: "Leather Handbag", price: 199, category: "Fashion", categorySlug: "fashion", img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1935&auto=format&fit=crop", orders: 89 },

    // Home & Living
    { id: "hl-1", name: "Modern Sofa", price: 899, category: "Home & Living", categorySlug: "home-living", img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=2070&auto=format&fit=crop", orders: 45 },
    { id: "hl-2", name: "Ceramic Vase Set", price: 45, category: "Home & Living", categorySlug: "home-living", img: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?q=80&w=2070&auto=format&fit=crop", orders: 123 },
    { id: "hl-3", name: "Coffee Table", price: 150, category: "Home & Living", categorySlug: "home-living", img: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?q=80&w=1976&auto=format&fit=crop", orders: 87 },
    { id: "hl-4", name: "Table Lamp", price: 60, category: "Home & Living", categorySlug: "home-living", img: "https://placehold.co/600x400?text=Table+Lamp", orders: 234 },
    { id: "hl-5", name: "Wall Art Frame", price: 85, category: "Home & Living", categorySlug: "home-living", img: "https://images.unsplash.com/photo-1582037928769-181f2644ecb7?q=80&w=900", orders: 67 },

    // Grocery
    { id: "gr-1", name: "Organic Olive Oil", price: 25, category: "Grocery", categorySlug: "grocery", img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=900", orders: 543 },
    { id: "gr-2", name: "Premium Coffee Beans", price: 18, category: "Grocery", categorySlug: "grocery", img: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=2070&auto=format&fit=crop", orders: 876 },
    { id: "gr-3", name: "Assorted Chocolates", price: 30, category: "Grocery", categorySlug: "grocery", img: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?q=80&w=2070&auto=format&fit=crop", orders: 345 },
    { id: "gr-4", name: "Fresh Organic Honey", price: 22, category: "Grocery", categorySlug: "grocery", img: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?q=80&w=2080&auto=format&fit=crop", orders: 234 },
    { id: "gr-5", name: "Exotic Spices Set", price: 40, category: "Grocery", categorySlug: "grocery", img: "https://images.unsplash.com/photo-1532336414038-cf19250c5757?q=80&w=2070&auto=format&fit=crop", orders: 123 },

    // Perfumes
    { id: "pr-1", name: "Luxury Eau de Parfum", price: 120, category: "Perfumes", categorySlug: "perfumes", img: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1904&auto=format&fit=crop", orders: 234 },
    { id: "pr-2", name: "Floral Scent", price: 85, category: "Perfumes", categorySlug: "perfumes", img: "https://placehold.co/600x400?text=Floral+Scent", orders: 345 },
    { id: "pr-3", name: "Men's Cologne", price: 95, category: "Perfumes", categorySlug: "perfumes", img: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=2070&auto=format&fit=crop", orders: 456 },
    { id: "pr-4", name: "Citrus Mist", price: 60, category: "Perfumes", categorySlug: "perfumes", img: "https://placehold.co/600x400?text=Citrus+Mist", orders: 123 },
    { id: "pr-5", name: "Rose Fragrance", price: 110, category: "Perfumes", categorySlug: "perfumes", img: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?q=80&w=900", orders: 78 },

    // Laptops
    { id: "lp-1", name: "MacBook Pro 16\"", price: 2499, category: "Laptops", categorySlug: "laptops", img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=2026&auto=format&fit=crop", orders: 312 },
    { id: "lp-2", name: "Dell XPS 15", price: 1899, category: "Laptops", categorySlug: "laptops", img: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?q=80&w=2069&auto=format&fit=crop", orders: 267 },
    { id: "lp-3", name: "HP Spectre x360", price: 1599, category: "Laptops", categorySlug: "laptops", img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=2071&auto=format&fit=crop", orders: 189 },
    { id: "lp-4", name: "ASUS ROG Zephyrus", price: 2199, category: "Laptops", categorySlug: "laptops", img: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=2068&auto=format&fit=crop", orders: 423 },

    // Gaming
    { id: "gm-1", name: "PlayStation 5", price: 499, category: "Gaming", categorySlug: "gaming", img: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?q=80&w=2070&auto=format&fit=crop", orders: 876 },
    { id: "gm-2", name: "Xbox Series X", price: 499, category: "Gaming", categorySlug: "gaming", img: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?q=80&w=2089&auto=format&fit=crop", orders: 654 },
    { id: "gm-3", name: "Nintendo Switch OLED", price: 349, category: "Gaming", categorySlug: "gaming", img: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?q=80&w=2070&auto=format&fit=crop", orders: 789 },
    { id: "gm-4", name: "Steam Deck", price: 399, category: "Gaming", categorySlug: "gaming", img: "https://images.unsplash.com/photo-1640955014216-75201056c829?q=80&w=2232&auto=format&fit=crop", orders: 432 },
];

/* =====================
   Constants (Defaults)
===================== */

const DEFAULT_PRODUCT_DESCRIPTION =
    "Experience premium quality and performance with this top-rated product. Designed for modern lifestyles, it offers exceptional durability and style.";

const DEFAULT_PRODUCT_SPECS = {
    Brand: "Premium Brand",
    Model: "2024 Edition",
    Warranty: "1 Year",
    Color: "Standard",
    "In Box": "Device, Charger, Manual",
};

const DEFAULT_RATING = 4.5;
const DEFAULT_REVIEWS = 128;
const DEFAULT_SIMILAR_LIMIT = 8;

/* =====================
   Internal Helpers
   (Not exported)
===================== */

const filterProductsByCategory = (slug) =>
    allProducts.filter(({ categorySlug }) => categorySlug === slug);

const enrichProduct = (product) => ({
    ...product,
    description: product.description || DEFAULT_PRODUCT_DESCRIPTION,
    rating: product.rating ?? DEFAULT_RATING,
    reviews: product.reviews ?? DEFAULT_REVIEWS,
    stock: product.stock ?? true,
    specs: product.specs || DEFAULT_PRODUCT_SPECS,
    images: product.images || Array(4).fill(product.img),
});

/* =====================
   Public API (Exports)
===================== */

// Get products by category slug
export const getProductsByCategory = (slug) => {
    return filterProductsByCategory(slug);
};

// Get category title by slug
export const getCategoryTitle = (slug) => {
    const category = categoriesData.find(({ link }) => link === slug);
    return category?.title || slug.replaceAll("-", " ");
};

// For Home page sections (keep backward compatibility)
export const mobilePhones = filterProductsByCategory("mobile-phones");
export const laptops = filterProductsByCategory("laptops");
export const accessories = filterProductsByCategory("headphones");

// Get product by ID
export const getProductById = (id) => {
    const product = allProducts.find(({ id: productId }) => productId === id);
    return product ? enrichProduct(product) : null;
};

// Get similar products (same category, excluding current)
export const getSimilarProducts = (currentProductId, categorySlug) => {
    return filterProductsByCategory(categorySlug)
        .filter(({ id }) => id !== currentProductId)
        .slice(0, DEFAULT_SIMILAR_LIMIT);
};
