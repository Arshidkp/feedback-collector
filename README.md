# 💬 Feedback Collector

A beginner-friendly full-stack web app built with **HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB**.

---

## 🗂 Project Structure

```
feedback-collector/
├── frontend/
│   ├── index.html   ← The webpage (structure)
│   ├── style.css    ← All the styling
│   └── script.js    ← Connects frontend to backend
└── backend/
    ├── server.js    ← The Node.js + Express server
    └── package.json ← Lists required packages
```

---

## ▶️ How to Run

### Step 1 — Install packages
Open a terminal inside the `backend` folder and run:
```bash
npm install
```
This downloads express, mongoose, and cors.

### Step 2 — Set your MongoDB URL
Open `backend/server.js` and find this line:
```js
const mongoURL = "mongodb://localhost:27017/feedbackDB";
```
- **Local MongoDB** → keep it as is
- **MongoDB Atlas** → replace with your Atlas connection string

### Step 3 — Start the server
```bash
node server.js
```
You should see:
```
Server is running at http://localhost:5000
Connected to MongoDB!
```

### Step 4 — Open the frontend
Open `frontend/index.html` in your browser. Done! 🎉

---

## 🔌 API Endpoints

| Method | URL | What it does |
|--------|-----|-------------|
| POST | `/addFeedback` | Save a new feedback |
| GET | `/feedbacks` | Get all feedbacks |
| DELETE | `/feedback/:id` | Delete one feedback by ID |

---

## 📦 Required Packages
```bash
npm install express mongoose cors
```
