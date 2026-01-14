

```md
# 🚀 PM Tool – Modern Project & Task Management System

PM Tool is a modern, clean, and fast **Project Management System** designed for teams, developers, and individuals to manage projects, tasks, deadlines, and workflow efficiently.

Built using **MERN Stack**, the system works like a lightweight version of **Jira, Trello, and Asana**, providing a beautiful and user-friendly experience.

---

## 🌟 Features

### ✅ **Project Management**
- Create new projects with title & description  
- View all user-created projects  
- Clean dashboard with sidebar  
- Beautiful project cards  

### ✅ **Task Management**
- Create tasks inside a project  
- Assign task to a team member (simple name system)  
- Set deadlines  
- View all tasks in grid layout  
- Click a task to open full details  
- Update:
  - Title  
  - Description  
  - Assigned member  
  - Deadline  
  - Timeline/status (Todo → In-progress → Completed)  

### ✅ **Progress Tracking**
- Auto-progress bar for each project  
- Shows project completion %  
- Updates automatically based on task status  

### ✅ **Modern UI**
- Attractive dashboard design  
- Beautiful task cards  
- Smooth gradients & shadows  
- Animations using AOS  
- Fully responsive and mobile-friendly  

### 🛡 **Authentication**
- Secure login  
- JWT-based protected routes  
- Role-free simple structure  

---

## 🏗 **Tech Stack**

### **Frontend**
- React.js  
- Tailwind CSS  
- React Router  
- AOS Animations  

### **Backend**
- Node.js  
- Express.js  
- MongoDB + Mongoose  
- JWT Authentication  

---

## 📁 **Project Structure**

```

project-management/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   └── App.js
│   └── tailwind.config.js
│
└── README.md

````

---

## 🧩 **Main API Endpoints**

### **Projects**
| Method | Endpoint                   | Description              |
|--------|-----------------------------|--------------------------|
| POST   | `/api/projects`             | Create project          |
| GET    | `/api/projects`             | Get all projects        |
| GET    | `/api/projects/:id`         | Get single project      |
| PUT    | `/api/projects/:id/status`  | Update project status   |

### **Tasks**
| Method | Endpoint                           | Description              |
|--------|-------------------------------------|--------------------------|
| POST   | `/api/tasks`                        | Create task             |
| GET    | `/api/tasks/project/:projectId`     | Get all tasks of project |
| GET    | `/api/tasks/:id`                    | Get single task         |
| PUT    | `/api/tasks/:id`                    | Update task info        |
| PUT    | `/api/tasks/:id/status`             | Update task status      |

---

## 📸 **Screenshots (Add when uploading)**

- Dashboard  
- Project Page  
- Task Page  
- Task Editing  
- Progress Bar  

---

## 💡 **How to Run**

### 1️⃣ Clone Repo
```bash
git clone https://github.com/yourusername/pm-tool.git
cd pm-tool
````

### 2️⃣ Install Backend Dependencies

```bash
cd backend
npm install
```

### 3️⃣ Install Frontend Dependencies

```bash
cd frontend
npm install
```

### 4️⃣ Start Backend

```bash
npm run dev
```

### 5️⃣ Start Frontend

```bash
npm start
```

---

## 🔥 Why This Project Is Impressive?

* Clean MERN architecture
* Operational task system with editing
* Well-designed UI
* Real-world workflow
* Impressive for internship/project submission
* HR-friendly, simple understanding
* Shows full-stack capability

---

## ✨ Author

**Gaurav Yadav**
Full Stack Developer (MERN + Python ML)
Passionate about building automation tools & modern web applications.

---

```


