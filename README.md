📝 Resume Maker – MERN Stack Project

A full-stack Resume Builder web application that allows users to create, edit, preview, and manage professional resumes with real-time updates. Built using the MERN stack with secure authentication, responsive UI, and PDF export functionality.

🚀 Features

🔐 User Authentication

Register & Login

JWT-based authentication

Password hashing with bcrypt

Protected routes

🧾 Resume Builder

Create, edit, and delete resumes

Live preview while editing

Multiple resume sections:

Personal Information

Education

Experience

Skills

Projects

Certifications

Languages

Contact Details

🎨 Templates & Preview

Resume templates

Real-time resume preview

📄 PDF Download

Download resumes as PDF files

📊 Dashboard

View and manage all resumes in one place

📱 Responsive UI

Fully responsive design using Tailwind CSS

🛠️ Tech Stack
Frontend

React (Vite)

Tailwind CSS

React Context API (State Management)

Backend

Node.js

Express.js

Database

MongoDB (Local or MongoDB Atlas)

Authentication & Security

JSON Web Tokens (JWT)

bcrypt

📂 Project Structure
my-project/
├─ backend/          # Express + MongoDB API
│  ├─ src/
│  ├─ package.json
│  ├─ .env.example
│
├─ frontend/         # React + Vite application
│  ├─ src/
│  ├─ package.json
│  ├─ .env.example
│
├─ db-backup/        # Database dump / seed data
│
├─ README.md         # Project documentation
└─ .gitignore

⚙️ Setup Instructions
1️⃣ Backend Setup
cd backend
npm install


Create a .env file from the example:

cp .env.example .env


Update the .env file with your values:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret


Run the backend server:

npm run dev


Backend API will run at:

http://localhost:5000

2️⃣ Frontend Setup
cd frontend
npm install


Create a .env file from the example:

cp .env.example .env


Update the .env file:

VITE_API_URL=http://localhost:5000


Run the frontend:

npm run dev


Frontend will be available at:

http://localhost:5173

3️⃣ Database Setup

If you want to restore the provided database backup:

mongorestore --db resume-builder ./db-backup/resume-builder


If using MongoDB Atlas, update your backend .env with the Atlas connection string.

🔐 Environment Variables

⚠️ Important

Do NOT commit real secrets.

Only .env.example files should be included in the repository.

Actual .env files must be ignored using .gitignore.

📌 Future Enhancements (Optional)

Multiple resume themes

Drag-and-drop section ordering

Resume sharing via link

Version history for resumes

Admin dashboard

👨‍💻 Author

Shreyas Patel
Full-Stack Developer (MERN)

⭐ If you like this project

Give it a ⭐ on GitHub — it helps a lot!
