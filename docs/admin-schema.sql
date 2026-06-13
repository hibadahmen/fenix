CREATE TABLE roles (
  id VARCHAR(40) PRIMARY KEY,
  name VARCHAR(80) NOT NULL UNIQUE
);

CREATE TABLE permissions (
  id VARCHAR(80) PRIMARY KEY,
  description VARCHAR(255) NOT NULL
);

CREATE TABLE role_permissions (
  role_id VARCHAR(40) NOT NULL REFERENCES roles(id),
  permission_id VARCHAR(80) NOT NULL REFERENCES permissions(id),
  PRIMARY KEY (role_id, permission_id)
);

CREATE TABLE admin_users (
  id VARCHAR(40) PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role_id VARCHAR(40) NOT NULL REFERENCES roles(id),
  two_factor_enabled BOOLEAN NOT NULL DEFAULT FALSE,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE customers (
  id VARCHAR(40) PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  phone VARCHAR(40),
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categories (
  id VARCHAR(40) PRIMARY KEY,
  name VARCHAR(120) NOT NULL UNIQUE,
  slug VARCHAR(140) NOT NULL UNIQUE
);

CREATE TABLE brands (
  id VARCHAR(40) PRIMARY KEY,
  name VARCHAR(120) NOT NULL UNIQUE,
  slug VARCHAR(140) NOT NULL UNIQUE
);

CREATE TABLE products (
  id VARCHAR(40) PRIMARY KEY,
  name VARCHAR(180) NOT NULL,
  description TEXT NOT NULL,
  category_id VARCHAR(40) NOT NULL REFERENCES categories(id),
  brand_id VARCHAR(40) NOT NULL REFERENCES brands(id),
  regular_price DECIMAL(12, 2) NOT NULL,
  sale_price DECIMAL(12, 2),
  stock_quantity INTEGER NOT NULL DEFAULT 0,
  low_stock_threshold INTEGER NOT NULL DEFAULT 10,
  sku VARCHAR(80) NOT NULL UNIQUE,
  status VARCHAR(30) NOT NULL CHECK (status IN ('available', 'unavailable', 'archived')),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE product_images (
  id VARCHAR(40) PRIMARY KEY,
  product_id VARCHAR(40) NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE product_variants (
  id VARCHAR(40) PRIMARY KEY,
  product_id VARCHAR(40) NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  size VARCHAR(60),
  color VARCHAR(60),
  model VARCHAR(120),
  sku VARCHAR(100) UNIQUE,
  stock_quantity INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE orders (
  id VARCHAR(40) PRIMARY KEY,
  customer_id VARCHAR(40) NOT NULL REFERENCES customers(id),
  total DECIMAL(12, 2) NOT NULL,
  shipping_address TEXT NOT NULL,
  payment_method VARCHAR(80) NOT NULL,
  status VARCHAR(30) NOT NULL CHECK (status IN ('pending', 'confirmed', 'preparing', 'shipped', 'delivered', 'cancelled', 'refunded')),
  ordered_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE order_items (
  id VARCHAR(40) PRIMARY KEY,
  order_id VARCHAR(40) NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id VARCHAR(40) NOT NULL REFERENCES products(id),
  quantity INTEGER NOT NULL,
  unit_price DECIMAL(12, 2) NOT NULL
);

CREATE TABLE stock_movements (
  id VARCHAR(40) PRIMARY KEY,
  product_id VARCHAR(40) NOT NULL REFERENCES products(id),
  movement_type VARCHAR(10) NOT NULL CHECK (movement_type IN ('in', 'out')),
  quantity INTEGER NOT NULL,
  reason VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE payments (
  id VARCHAR(40) PRIMARY KEY,
  order_id VARCHAR(40) NOT NULL REFERENCES orders(id),
  amount DECIMAL(12, 2) NOT NULL,
  method VARCHAR(80) NOT NULL,
  status VARCHAR(30) NOT NULL CHECK (status IN ('paid', 'pending', 'failed', 'refunded')),
  paid_at TIMESTAMP
);

CREATE TABLE promotions (
  id VARCHAR(40) PRIMARY KEY,
  code VARCHAR(60) NOT NULL UNIQUE,
  discount_type VARCHAR(20) NOT NULL CHECK (discount_type IN ('percentage', 'fixed')),
  value DECIMAL(12, 2) NOT NULL,
  starts_at TIMESTAMP NOT NULL,
  ends_at TIMESTAMP NOT NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE reviews (
  id VARCHAR(40) PRIMARY KEY,
  product_id VARCHAR(40) NOT NULL REFERENCES products(id),
  customer_id VARCHAR(40) NOT NULL REFERENCES customers(id),
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment TEXT NOT NULL,
  response TEXT,
  status VARCHAR(30) NOT NULL CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_brand ON products(brand_id);
CREATE INDEX idx_orders_customer ON orders(customer_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_payments_status ON payments(status);
CREATE INDEX idx_stock_movements_product ON stock_movements(product_id);
