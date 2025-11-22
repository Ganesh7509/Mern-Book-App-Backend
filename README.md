# 📚 MERN Book Store — Backend

A complete backend API built using **Node.js, Express, and MongoDB**.  
Handles CRUD operations for book management.  
Backend is deployed on **Render**.

---
## 🛠️ Tech Stack  
- **Node.js**
- **Express.js**
- **MongoDB + Mongoose**
- **Render** (Deployment)
- **dotenv**
- **CORS**

---

## 🚀 Live Backend URL  
server/
│── controller/
│ └── book.controller.js
│── model/
│ └── book.model.js
│── routes/
│ └── book.routes.js
│── database.js
│── index.js
│── .env
│── package.json

---
## 🔗 API Endpoints  

### **1️⃣ Add Book**


POST /add-book


### **2️⃣ Get All Books**

GET /books


### **3️⃣ Delete Book**


DELETE /delete/:id


### **4️⃣ Update Book**


PUT /update/:id


---

▶️ Run Project Locally
1. Install dependencies
npm install

2. Create .env
MONGO_URI=your_mongodb_connection
PORT=5000

3. Start Server
npm run start

🌐 Deployment (Render)


Add MONGO_URI in environment variables

Select "Web Service"

Build command: npm install

Start command: npm start

🙌 Author

Ganesh Kunde
Backend Developer | MERN Stack


---

# 🎉 Finished!
