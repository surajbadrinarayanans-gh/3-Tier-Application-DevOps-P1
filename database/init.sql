CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    quantity INT,
    price DECIMAL
);

INSERT INTO products (name, quantity, price)
VALUES
('Laptop', 10, 800),
('Keyboard', 50, 20),
('Mouse', 100, 10);