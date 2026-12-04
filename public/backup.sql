-- Brew & Bean Coffee Co. (DEMO ONLY - FICTIONAL DATA)
-- Database Backup Dump

CREATE TABLE users (
  id INT PRIMARY KEY,
  email VARCHAR(255),
  password_hash VARCHAR(255),
  role VARCHAR(50)
);

INSERT INTO users (id, email, password_hash, role) VALUES
  (1, 'admin@brewandbean.example.com', '$2b$10$DEMOFAKEHASH000000000000000000000000000000000000001', 'superadmin'),
  (2, 'barista@brewandbean.example.com', '$2b$10$DEMOFAKEHASH000000000000000000000000000000000000002', 'staff'),
  (3, 'customer1@brewandbean.example.com', '$2b$10$DEMOFAKEHASH000000000000000000000000000000000000003', 'customer');

CREATE TABLE orders (
  id INT PRIMARY KEY,
  user_id INT,
  phone VARCHAR(50),
  total_inr INT,
  status VARCHAR(30)
);

INSERT INTO orders (id, user_id, phone, total_inr, status) VALUES
  (101, 3, '+91-90000-00001', 420, 'paid'),
  (102, 3, '+91-90000-00002', 260, 'pending');
