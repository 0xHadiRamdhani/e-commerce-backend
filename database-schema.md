# Database Schema - Platform E-Commerce

## Overview
Schema database untuk platform e-commerce (Toko Pakaian/Buku) dengan fokus pada empat entitas utama: Product, Category, User, dan Order.

---

## 1. ENTITAS PRODUCT

### SQL Schema (PostgreSQL/MySQL)
```sql
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    slug VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    stock_quantity INTEGER NOT NULL DEFAULT 0,
    main_image_url VARCHAR(500),
    category_id INTEGER,
    sku VARCHAR(100) UNIQUE,
    status VARCHAR(50) DEFAULT 'active',
    featured BOOLEAN DEFAULT FALSE,
    weight DECIMAL(8, 2),
    dimensions JSON,
    meta_title VARCHAR(255),
    meta_description TEXT,
    meta_keywords TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    
    CONSTRAINT fk_category 
        FOREIGN KEY (category_id) 
        REFERENCES categories(id) 
        ON DELETE SET NULL
);

-- Index untuk SEO dan performa
CREATE INDEX idx_products_slug ON products(slug);
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_status ON products(status);
CREATE INDEX idx_products_featured ON products(featured);
```

### MongoDB/JSON Structure
```json
{
  "_id": ObjectId("..."),
  "slug": "kaos-polos-hitam",
  "name": "Kaos Polos Hitam",
  "description": "Kaos polos berkualitas premium dengan bahan 100% katun...",
  "price": 85000.00,
  "stock_quantity": 150,
  "main_image_url": "https://cdn.example.com/images/kaos-polos-hitam.jpg",
  "category": {
    "_id": ObjectId("..."),
    "name": "Pakaian Pria",
    "slug": "pakaian-pria"
  },
  "sku": "KPH-001",
  "status": "active",
  "featured": true,
  "weight": 0.25,
  "dimensions": {
    "length": 70,
    "width": 50,
    "height": 2
  },
  "images": [
    "https://cdn.example.com/images/kaos-polos-hitam-1.jpg",
    "https://cdn.example.com/images/kaos-polos-hitam-2.jpg"
  ],
  "seo": {
    "meta_title": "Kaos Polos Hitam Premium - Toko Online",
    "meta_description": "Beli kaos polos hitam berkualitas premium di toko online kami",
    "meta_keywords": "kaos polos, kaos hitam, pakaian pria"
  },
  "variants": [
    {
      "size": "S",
      "color": "Hitam",
      "stock": 30,
      "price": 85000
    },
    {
      "size": "M",
      "color": "Hitam",
      "stock": 50,
      "price": 85000
    }
  ],
  "created_at": ISODate("2024-01-01T00:00:00Z"),
  "updated_at": ISODate("2024-01-15T10:30:00Z"),
  "deleted_at": null
}
```

---

## 2. ENTITAS CATEGORY

### SQL Schema
```sql
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    parent_id INTEGER,
    image_url VARCHAR(500),
    sort_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    meta_title VARCHAR(255),
    meta_description TEXT,
    meta_keywords TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    
    CONSTRAINT fk_parent_category 
        FOREIGN KEY (parent_id) 
        REFERENCES categories(id) 
        ON DELETE CASCADE
);

-- Index untuk performa
CREATE INDEX idx_categories_slug ON categories(slug);
CREATE INDEX idx_categories_parent ON categories(parent_id);
CREATE INDEX idx_categories_active ON categories(is_active);
```

### MongoDB/JSON Structure
```json
{
  "_id": ObjectId("..."),
  "name": "Pakaian Pria",
  "slug": "pakaian-pria",
  "description": "Koleksi pakaian pria terlengkap dan terbaru",
  "parent": {
    "_id": ObjectId("..."),
    "name": "Fashion",
    "slug": "fashion"
  },
  "image_url": "https://cdn.example.com/images/categories/pakaian-pria.jpg",
  "sort_order": 1,
  "is_active": true,
  "path": "fashion/pakaian-pria",
  "level": 2,
  "seo": {
    "meta_title": "Pakaian Pria - Fashion Modern & Stylish",
    "meta_description": "Temukan koleksi pakaian pria terlengkap di toko online kami",
    "meta_keywords": "pakaian pria, fashion pria, baju pria"
  },
  "created_at": ISODate("2024-01-01T00:00:00Z"),
  "updated_at": ISODate("2024-01-10T15:20:00Z"),
  "deleted_at": null
}
```

---

## 3. ENTITAS USER

### SQL Schema
```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL, -- Hashed password
    role VARCHAR(50) NOT NULL DEFAULT 'customer',
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    phone VARCHAR(20),
    avatar_url VARCHAR(500),
    email_verified BOOLEAN DEFAULT FALSE,
    phone_verified BOOLEAN DEFAULT FALSE,
    status VARCHAR(50) DEFAULT 'active',
    last_login_at TIMESTAMP,
    login_count INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    
    CONSTRAINT chk_role CHECK (role IN ('admin', 'customer', 'seller'))
);

-- Index untuk performa dan keamanan
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_status ON users(status);
```

### MongoDB/JSON Structure
```json
{
  "_id": ObjectId("..."),
  "email": "john.doe@example.com",
  "password": "$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // bcrypt hashed
  "role": "customer", // admin, customer, seller
  "profile": {
    "first_name": "John",
    "last_name": "Doe",
    "phone": "+6281234567890",
    "avatar_url": "https://cdn.example.com/avatars/john-doe.jpg"
  },
  "verification": {
    "email_verified": true,
    "phone_verified": true,
    "email_verified_at": ISODate("2024-01-05T10:00:00Z"),
    "phone_verified_at": ISODate("2024-01-06T15:30:00Z")
  },
  "status": "active", // active, inactive, suspended
  "last_login_at": ISODate("2024-01-20T08:45:00Z"),
  "login_count": 25,
  "addresses": [
    {
      "type": "shipping",
      "is_default": true,
      "recipient_name": "John Doe",
      "phone": "+6281234567890",
      "address_line1": "Jl. Sudirman No. 123",
      "address_line2": "Apartemen ABC, Lt. 15",
      "city": "Jakarta",
      "province": "DKI Jakarta",
      "postal_code": "12345",
      "country": "Indonesia"
    }
  ],
  "preferences": {
    "currency": "IDR",
    "language": "id",
    "newsletter_subscribed": true
  },
  "created_at": ISODate("2024-01-01T00:00:00Z"),
  "updated_at": ISODate("2024-01-20T08:45:00Z"),
  "deleted_at": null
}
```

---

## 4. ENTITAS ORDER

### SQL Schema
```sql
-- Tabel utama orders
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    order_number VARCHAR(50) UNIQUE NOT NULL,
    user_id INTEGER NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'pending',
    payment_status VARCHAR(50) NOT NULL DEFAULT 'pending',
    payment_method VARCHAR(50),
    subtotal DECIMAL(12, 2) NOT NULL,
    tax_amount DECIMAL(12, 2) DEFAULT 0,
    shipping_cost DECIMAL(12, 2) DEFAULT 0,
    total_amount DECIMAL(12, 2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'IDR',
    shipping_address JSON,
    billing_address JSON,
    notes TEXT,
    tracking_number VARCHAR(100),
    ordered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    paid_at TIMESTAMP,
    shipped_at TIMESTAMP,
    delivered_at TIMESTAMP,
    cancelled_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT fk_order_user 
        FOREIGN KEY (user_id) 
        REFERENCES users(id) 
        ON DELETE CASCADE,
    CONSTRAINT chk_order_status CHECK (status IN ('pending', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded')),
    CONSTRAINT chk_payment_status CHECK (payment_status IN ('pending', 'paid', 'failed', 'refunded'))
);

-- Tabel order_items untuk detail produk
CREATE TABLE order_items (
    id SERIAL PRIMARY KEY,
    order_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    product_name VARCHAR(255) NOT NULL,
    product_slug VARCHAR(255) NOT NULL,
    product_image_url VARCHAR(500),
    quantity INTEGER NOT NULL,
    unit_price DECIMAL(12, 2) NOT NULL,
    total_price DECIMAL(12, 2) NOT NULL,
    variant_info JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT fk_order_item_order 
        FOREIGN KEY (order_id) 
        REFERENCES orders(id) 
        ON DELETE CASCADE,
    CONSTRAINT fk_order_item_product 
        FOREIGN KEY (product_id) 
        REFERENCES products(id) 
        ON DELETE RESTRICT
);

-- Index untuk performa
CREATE INDEX idx_orders_user ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_payment_status ON orders(payment_status);
CREATE INDEX idx_orders_order_number ON orders(order_number);
CREATE INDEX idx_order_items_order ON order_items(order_id);
CREATE INDEX idx_order_items_product ON order_items(product_id);
```

### MongoDB/JSON Structure
```json
{
  "_id": ObjectId("..."),
  "order_number": "ORD-2024-0001",
  "user": {
    "_id": ObjectId("..."),
    "email": "john.doe@example.com",
    "first_name": "John",
    "last_name": "Doe"
  },
  "status": "processing", // pending, processing, shipped, delivered, cancelled, refunded
  "payment_status": "paid", // pending, paid, failed, refunded
  "payment_method": "bank_transfer",
  "pricing": {
    "subtotal": 250000,
    "tax_amount": 25000,
    "shipping_cost": 15000,
    "total_amount": 290000,
    "currency": "IDR"
  },
  "addresses": {
    "shipping": {
      "recipient_name": "John Doe",
      "phone": "+6281234567890",
      "address_line1": "Jl. Sudirman No. 123",
      "address_line2": "Apartemen ABC, Lt. 15",
      "city": "Jakarta",
      "province": "DKI Jakarta",
      "postal_code": "12345",
      "country": "Indonesia"
    },
    "billing": {
      "recipient_name": "John Doe",
      "phone": "+6281234567890",
      "address_line1": "Jl. Sudirman No. 123",
      "address_line2": "Apartemen ABC, Lt. 15",
      "city": "Jakarta",
      "province": "DKI Jakarta",
      "postal_code": "12345",
      "country": "Indonesia"
    }
  },
  "items": [
    {
      "product": {
        "_id": ObjectId("..."),
        "name": "Kaos Polos Hitam",
        "slug": "kaos-polos-hitam",
        "image_url": "https://cdn.example.com/images/kaos-polos-hitam.jpg"
      },
      "quantity": 2,
      "unit_price": 85000,
      "total_price": 170000,
      "variant": {
        "size": "M",
        "color": "Hitam"
      }
    },
    {
      "product": {
        "_id": ObjectId("..."),
        "name": "Buku Pemrograman JavaScript",
        "slug": "buku-pemrograman-javascript",
        "image_url": "https://cdn.example.com/images/buku-js.jpg"
      },
      "quantity": 1,
      "unit_price": 80000,
      "total_price": 80000,
      "variant": {}
    }
  ],
  "tracking_number": "TRK123456789",
  "notes": "Mohon kirim di hari kerja",
  "timestamps": {
    "ordered_at": ISODate("2024-01-20T10:30:00Z"),
    "paid_at": ISODate("2024-01-20T10:35:00Z"),
    "shipped_at": null,
    "delivered_at": null,
    "cancelled_at": null
  },
  "created_at": ISODate("2024-01-20T10:30:00Z"),
  "updated_at": ISODate("2024-01-20T10:35:00Z")
}
```

---

## RELASI ANTAR ENTITAS

### Diagram Relasi
```
Users (1) ----< (N) Orders
   ^                    |
   |                    |
   |                    v
Categories (1) ----< (N) Products
   |                    ^
   |                    |
   +----< (N) Categories (self-referencing)
```

### Penjelasan Relasi:
1. **User → Orders**: One-to-Many (Satu user bisa memiliki banyak order)
2. **Category → Products**: One-to-Many (Satu kategori bisa memiliki banyak produk)
3. **Category → Categories**: Self-referencing (Kategori bisa memiliki sub-kategori)
4. **Order → OrderItems**: One-to-Many (Satu order bisa memiliki banyak item)
5. **Product → OrderItems**: One-to-Many (Satu produk bisa ada di banyak order)

---

## FITUR SEO UNTUK NUXT.JS

### Product SEO Fields:
- `slug`: Unique identifier untuk URL (contoh: `/produk/kaos-polos-hitam`)
- `meta_title`: Tag <title> untuk halaman produk
- `meta_description`: Meta description untuk SEO
- `meta_keywords`: Keywords untuk mesin pencari

### Category SEO Fields:
- `slug`: Unique identifier untuk URL kategori
- `meta_title`: Title tag untuk halaman kategori
- `meta_description`: Deskripsi kategori untuk SEO
- `meta_keywords`: Keywords kategori

### JSON-LD Structure (untuk Rich Snippets):
```json
{
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Kaos Polos Hitam",
  "image": "https://cdn.example.com/images/kaos-polos-hitam.jpg",
  "description": "Kaos polos berkualitas premium dengan bahan 100% katun",
  "sku": "KPH-001",
  "offers": {
    "@type": "Offer",
    "price": "85000",
    "priceCurrency": "IDR",
    "availability": "https://schema.org/InStock"
  }
}
```

---

## INDEXING STRATEGY

### Critical Indexes:
1. **Products**: slug, category_id, status, featured
2. **Categories**: slug, parent_id, is_active
3. **Users**: email, role, status
4. **Orders**: user_id, status, payment_status, order_number
5. **OrderItems**: order_id, product_id

### Composite Indexes:
```sql
-- Untuk pencarian produk yang aktif dan tersedia
CREATE INDEX idx_products_search ON products(status, stock_quantity, featured);

-- Untuk order history user
CREATE INDEX idx_orders_user_status ON orders(user_id, status, ordered_at DESC);
```

---

## BEST PRACTICES

1. **Soft Delete**: Gunakan `deleted_at` timestamp untuk soft delete
2. **Timestamps**: Selalu sertakan `created_at` dan `updated_at`
3. **Data Validation**: Gunakan CHECK constraints untuk validasi data
4. **Foreign Keys**: Pastikan integritas referential dengan FK constraints
5. **Indexing**: Buat index pada kolom yang sering digunakan untuk query
6. **SEO Optimization**: Pastikan slug unique dan SEO-friendly
7. **Security**: Password harus di-hash sebelum disimpan
8. **Scalability**: Desain schema untuk mendukung pertumbuhan data

Schema ini mendukung fitur e-commerce lengkap termasuk manajemen produk, kategori hierarkis, user management, dan order processing dengan optimalisasi SEO untuk Nuxt.js.