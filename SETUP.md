# Hotel Management — Python + React + MySQL

## Prerequisites

- Python 3.11+ (recommended)
- Node.js 18+
- MySQL 8+ (server running locally or reachable on your network)

## 1. MySQL database

Create an empty database (name can match your `DATABASE_URL`):

```sql
CREATE DATABASE hotel_management CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Grant your MySQL user access. **Do not share your MySQL password in chat** — put it only in `backend/.env`.

## 2. Backend

```bash
cd backend
python -m venv .venv
# Windows:
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
```

Edit `backend/.env`: set `DATABASE_URL` and a strong `SECRET_KEY`.

Run the API:

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

- API root: http://127.0.0.1:8000/api  
- Swagger UI: http://127.0.0.1:8000/docs  
- Health: `GET /api/health` (API up) and `GET /api/health/db` (MySQL connectivity)

## 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 — the dev server proxies `/api` to port 8000.

For a production build, set `VITE_API_URL` in `.env` to your API origin (no trailing slash), then `npm run build`.

## API summary

| Method | Path | Auth |
|--------|------|------|
| GET | `/api/health` | No |
| GET | `/api/health/db` | No |
| POST | `/api/auth/register` | No (body: email, password, full_name) |
| POST | `/api/auth/login` | No (body: email, password) |
| GET | `/api/auth/me` | Bearer JWT |

The React app shows **backend online / offline** and **database** status in the sidebar and dashboard.
