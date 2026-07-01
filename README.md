# Codiora – Internship Management System
### MERN Stack | Week 2 Task (Intermediate Level)

An upgraded full-stack Internship Management System built with:
- **MongoDB** – Database
- **Express.js** – REST API backend
- **React.js** – Frontend UI
- **Node.js** – Server runtime

---

## New Features in Week 2

| Feature | Description |
|---------|-------------|
| ✅ Dashboard | Stats cards, donut chart, tech bar chart, recent records |
| ✅ Edit | Update any registration via a modal popup |
| ✅ Delete | Remove registrations with confirmation |
| ✅ Search | Real-time search by name or email |
| ✅ Filters | Filter by Technology and Status |
| ✅ Status | Pending / Approved / Rejected per registration |
| ✅ Dark Mode | Full light/dark theme toggle |
| ✅ Phone Field | Optional phone number field added |
| ✅ Toast Notifications | Success/error feedback |
| ✅ Responsive UI | Works on mobile and desktop |

---

## Project Structure

```
internship-mgmt/
├── backend/
│   ├── models/Registration.js
│   ├── routes/registration.js
│   ├── .env
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.js / .css
│   │   │   ├── Dashboard.js / .css
│   │   │   ├── RegistrationForm.js / .css
│   │   │   ├── ManagementTable.js / .css
│   │   │   ├── EditModal.js / .css
│   │   │   └── Toast.js / .css
│   │   ├── App.js / App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── README.md
```

---

## Setup Instructions

### Prerequisites
- Node.js (v16+)
- MongoDB (running locally)
- npm

### Step 1 – Start MongoDB
```bash
mongod
```

### Step 2 – Run Backend
```bash
cd backend
npm install
npm run dev
```
Runs on: http://localhost:5000

### Step 3 – Run Frontend
```bash
cd frontend
npm install
npm start
```
Opens: http://localhost:3000

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/registrations | Get all (supports ?search=&technology=&status=) |
| GET | /api/registrations/:id | Get single record |
| POST | /api/registrations | Create new |
| PUT | /api/registrations/:id | Update record |
| DELETE | /api/registrations/:id | Delete record |

---

**Codiora House (Private) Limited — Week 2 Task**
