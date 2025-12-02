# 🚀 Simple REST API with Express.js

This is a beginner-friendly REST API built using Node.js + Express.js. It demonstrates basic CRUD operations (Create, Read, Update, Delete) using a JSON file as the database.

## 📌 Features

| Operation | Method | Endpoint | Description |
|-----------|--------|----------|-------------|
| Read all users | `GET` | `/api/users` | Returns all users |
| Read single user | `GET` | `/api/users/:id` | Returns a user by ID |
| Create user | `POST` | `/api/users` | Adds a new user |
| Update user (partial) | `PATCH` | `/api/users/:id` | Updates specific fields of a user |
| Delete user | `DELETE` | `/api/users/:id` | Deletes a user by ID |
| Server-side rendered list | `GET` | `/users` | Displays users as HTML list in browser |

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| Node.js | Runtime |
| Express.js | Web framework |
| fs module | Writing to JSON file |
| Postman / Thunder Client | API testing |

## 📂 Project Structure

```
.
├── index.js              # Main server file
├── MOCK_DATA.json        # JSON file used as database
├── package.json
└── README.md
```

## ▶️ Getting Started

### 1️⃣ Install dependencies

```bash
npm install
```

### 2️⃣ Start the server

```bash
npm start
```

OR (if watching file changes)

```bash
node --watch index.js
```

### 3️⃣ Server runs on:

```
http://localhost:8000
```

## 📌 Sample API Requests

### ➕ Create User (`POST`)

```http
POST /api/users
Body (x-www-form-urlencoded or JSON):
{
  "first_name": "John",
  "last_name": "Doe",
  "email": "john@example.com"
}
```

### ✏️ Update User (`PATCH`)

```http
PATCH /api/users/3
Body:
{
  "first_name": "Updated Name"
}
```

### ❌ Delete User (`DELETE`)

```http
DELETE /api/users/3
```

## ❗ Important Notes

🔹 Data is stored in `MOCK_DATA.json`.  
🔹 `fs.writeFile()` is used to update the file whenever POST / PATCH / DELETE is executed.  
🔹 IDs are not renumbered after deletion — they act as permanent unique identifiers.

## 🎯 Learning Outcomes

By building this project, you learn:

✔️ Express routing  
✔️ Working with middlewares  
✔️ Sending HTML vs JSON responses  
✔️ CRUD operations  
✔️ File-based data persistence using `fs`