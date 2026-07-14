# 🤖 AI CRM HCP

An AI-powered Customer Relationship Management (CRM) application designed for Pharmaceutical Representatives to manage Healthcare Professional (HCP) interactions efficiently.

The application uses **Google Gemini AI** to extract structured information from natural language conversations and automatically populate a CRM form, reducing manual data entry.

---

# 🚀 Features

## 🤖 AI Interaction Extraction
- Enter interaction details in natural language.
- Uses Google Gemini AI to extract:
  - Doctor Name
  - Hospital
  - Discussion Summary
  - Medicines
  - Follow-up Details
- Automatically fills the CRM form.

## 📋 Interaction Management
- Create new interactions
- View all interactions
- Update existing interactions
- Delete interactions

## 🗄 Database
- PostgreSQL database
- SQLAlchemy ORM
- FastAPI REST APIs

## 💻 Frontend
- React.js
- Redux Toolkit
- Axios
- Bootstrap 5

## ⚙ Backend
- FastAPI
- SQLAlchemy
- PostgreSQL
- Google Gemini AI
- LangChain

---

# 🛠 Tech Stack

## Frontend
- React.js
- Redux Toolkit
- Axios
- Bootstrap
- Vite

## Backend
- FastAPI
- SQLAlchemy
- PostgreSQL
- Pydantic
- LangChain
- Google Gemini API

---

# 📁 Project Structure

```
AI-CRM-HCP
│
├── backend
│   ├── app
│   │   ├── ai
│   │   ├── api
│   │   ├── database
│   │   ├── models
│   │   ├── schemas
│   │   ├── services
│   │   └── main.py
│   │
│   ├── requirements.txt
│   └── .env
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── redux
│   │   ├── services
│   │   ├── assets
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

# ⚡ Installation

## 1. Clone Repository

```bash
git clone https://github.com/Sunilmonu/AI-CRM-HCP.git

cd AI-CRM-HCP
```

---

# Backend Setup

## Install Dependencies

```bash
cd backend

pip install -r requirements.txt
```

---

## Configure Environment Variables

Create a `.env` file inside the backend folder.

```env
GOOGLE_API_KEY=YOUR_GOOGLE_API_KEY
MODEL_NAME=gemini-2.0-flash
```

Update the PostgreSQL connection in `database.py`.

---

## Run Backend

```bash
uvicorn app.main:app --reload
```

Backend runs on

```
http://127.0.0.1:8000
```

Swagger Documentation

```
http://127.0.0.1:8000/docs
```

---

# Frontend Setup

## Install Dependencies

```bash
cd frontend

npm install
```

---

## Run Frontend

```bash
npm run dev
```

Frontend runs on

```
http://localhost:5173
```

---

# API Endpoints

## AI

### Extract Interaction

```
POST /ai/extract
```

Request

```json
{
    "prompt":"Met Dr. Rajesh today at Apollo Hospital. Discussed diabetes medicine. Prescribed Glycomet. Follow-up next Monday."
}
```

Response

```json
{
    "doctor_name":"Dr. Rajesh",
    "hospital":"Apollo Hospital",
    "discussion":"Discussed diabetes medicine.",
    "medicines":"Glycomet",
    "follow_up":"Next Monday",
    "summary":"Meeting"
}
```

---

## Interactions

### Get All

```
GET /interactions/
```

### Get By Id

```
GET /interactions/{id}
```

### Create

```
POST /interactions/
```

### Update

```
PUT /interactions/{id}
```

### Delete

```
DELETE /interactions/{id}
```

---

# Application Workflow

```
User enters interaction
        │
        ▼
Google Gemini AI
        │
Extracts CRM Information
        │
        ▼
Auto-fills CRM Form
        │
        ▼
Save to PostgreSQL
        │
        ▼
Display Saved Interactions
        │
        ▼
Edit / Delete Interaction
```

---

# CRUD Operations

✅ Create Interaction

✅ Read Interactions

✅ Update Interaction

✅ Delete Interaction

---

# AI Capabilities

The application leverages **Google Gemini AI** through **LangChain** to convert natural language interaction notes into structured CRM data.

Example Input

```
Met Dr. Priya at Apollo Hospital.
Discussed diabetes treatment.
Suggested Glycomet.
Follow-up next Monday.
```

Automatically Extracted

- Doctor Name
- Hospital
- Discussion
- Medicines
- Follow-up
- Summary

---

# Future Enhancements

- Authentication & Authorization
- Dashboard Analytics
- Search & Filters
- Export to Excel/PDF
- AI-generated Meeting Insights
- Role-Based Access Control
- Cloud Deployment

---

# Developed By

**Sunil Kumar**

Software Developer

GitHub:
https://github.com/Sunilmonu

---

# License

This project is developed as part of an AI CRM HCP assignment for educational and evaluation purposes.
