# Server

This folder contains the Express backend that provides authentication and resume/blog APIs.

## Setup

Copy `.env.example` to `.env` and set:

```
MONGODB_URI=mongodb://localhost:27017/resume-builder
JWT_SECRET=your-secret
CLIENT_URLS=http://localhost:5173
PORT=5000
```

Install and run:

```bash
cd server
npm install
npm run dev
```

