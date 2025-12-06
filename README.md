# Simple Inventory Management App (MySQL)

A small full-stack inventory management project using:

- **Backend:** Node.js + Express + MySQL  
- **Frontend:** HTML, CSS, JavaScript (Fetch API)

## Features

- Add product (name, quantity, price)
- View product list
- Edit existing product
- Delete product

Perfect as a simple GitHub project or mini full-stack example.

---

## 1. Setup MySQL

1. Open your MySQL client (phpMyAdmin, MySQL Workbench, or terminal).
2. Run the SQL script:

```sql
-- file: backend/schema.sql
CREATE DATABASE IF NOT EXISTS inventory_db;

USE inventory_db;

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  quantity INT NOT NULL DEFAULT 0,
  price DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

> Make sure your MySQL user, password and host match the config in `backend/db.js`.

---

## 2. Run Backend

```bash
cd backend
npm install
npm start   # or: node server.js
```

Backend will run on `http://localhost:5000`.

---

## 3. Run Frontend

Just open this file in your browser:

```text
frontend/index.html
```

The frontend will call the backend API at `http://localhost:5000/api/products`.

---

## 4. API Endpoints (for reference)

- `GET /api/products` – list all products  
- `POST /api/products` – create new product  
- `PUT /api/products/:id` – update product  
- `DELETE /api/products/:id` – delete product  

---

## 5. How to Push to GitHub

```bash
git init
git add .
git commit -m "Simple inventory management app with Node + MySQL"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

You can mention this project in your resume as:

> "Built a simple full-stack inventory management app using Node.js, Express, MySQL and vanilla JavaScript."
