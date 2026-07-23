# Audit Log Dashboard

A full-stack Audit Log Management Dashboard built with React, Node.js, Express, MongoDB, and Tailwind CSS.

## Features

- View audit logs in a responsive dashboard
- Search logs by actor, action, or resource
- Filter logs by:
  - Severity (Low, Medium, High)
  - Status (Success, Failed)

- Sort logs by:
  - Timestamp
  - Actor
  - Role
  - Severity
  - Status
  - Region

- Pagination support
- Bulk JSON log upload
- Loading states
- Toast notifications
- Responsive UI
- MongoDB Atlas integration

---

## Tech Stack

### Frontend

- React
- Vite
- Tailwind CSS
- Axios
- React Hot Toast
- React Icons

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- CORS
- dotenv

---

## Project Structure

```text
client/
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── utils/
│   └── App.jsx
S
server/
├── src/
  ├── controllers/
  ├── models/
  ├── routes/
  ├── config/
└── server.js
└── app.js
```

---

## Environment Variables

Create a `.env` file inside the server directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
```

### Backend Setup

```bash
cd server

npm install

npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

### Frontend Setup

```bash
cd client

npm install

npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

## API Endpoints

### Get Logs

```http
GET /api/logs
```

Query Parameters:

```text
page
limit
search
severity
status
sortBy
order
```

Example:

```http
GET /api/logs?page=1&limit=10&severity=high
```

---

### Bulk Upload Logs

```http
POST /api/logs/bulk-upload
```

Request Body:

```json
[
  {
    "actor": "Sathyan",
    "role": "Admin",
    "action": "Login",
    "resource": "Dashboard",
    "resourceType": "Page",
    "ipAddress": "192.168.1.1",
    "region": "India",
    "severity": "high",
    "status": "success",
    "timestamp": "2026-07-22T10:00:00Z"
  }
]
```

###

---

## Sample Log Schema

```json
{
  "actor": "Sathyan",
  "role": "Admin",
  "action": "Login",
  "resource": "Dashboard",
  "resourceType": "Page",
  "ipAddress": "192.168.1.1",
  "region": "India",
  "severity": "high",
  "status": "success",
  "timestamp": "2026-07-22T10:00:00Z"
}
```

---

## Future Improvements

- JWT Authentication
- Role-based access control
- CSV Upload Support
- Export Logs to CSV/Excel
- Charts & Analytics Dashboard
- Real-time updates using Socket.IO
- Advanced date-range filtering

---
## Deployment links

Audit Logs Manager: https://audit-log-manager.netlify.app/

---
## Author

Sathyan A
Mail: sathyana3011@gmail.com
Portfolio: https://sathyandevportfolio.netlify.app/

GitHub: https://github.com/sathyan-a-wbd

LinkedIn: https://www.linkedin.com/in/sathyan-sathya3011/
