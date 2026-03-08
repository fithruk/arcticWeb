# Snippets App

Frontend + Backend application for creating, viewing, editing, deleting and searching code snippets.

## Stack

### Frontend

- Next.js
- TypeScript
- Tailwind CSS
- Axios

### Backend

- NestJS
- MongoDB
- Mongoose

---

## Features

- snippets list
- snippet details page
- create new snippet
- edit snippet
- delete snippet
- search by keyword
- filter by tags
- pagination
- basic form validation

---

## Project structure

```bash
frontend/   # Next.js client
backend/    # NestJS API
```

---

# Local setup

## 1. Clone repository

```bash
git clone <your-repository-url>
cd <your-project-folder>
```

---

## 2. Install dependencies

### Backend

```bash
cd backend
npm install
```

### Frontend

```bash
cd ../frontend
npm install
```

---

## 3. Environment variables

### Backend `.env.example`

Create `.env` file in `backend` folder:

```env
PORT=5000
MONGO_DB_URL=mongodb://localhost:27017/snippets_db
CLIENT_URL=http://localhost:3000
```

### Frontend `.env.example`

Create `.env.local` file in `frontend` folder:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

---

## 4. Run locally

### Start backend

```bash
cd backend
npm run start:dev
```

Backend should be available at:

```bash
http://localhost:5000
```

### Start frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

Frontend should be available at:

```bash
http://localhost:3000
```

---

# Available scripts

## Frontend

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Backend

```bash
npm run start:dev
npm run build
npm run start:prod
npm run lint
```

---

# API quick check

Base URL:

```bash
http://localhost:5000
```

## 1. Get all snippets

```http
GET /snippet
```

Example:

```bash
curl http://localhost:5000/snippet
```

With pagination:

```bash
curl "http://localhost:5000/snippet?page=1&limit=10"
```

With search:

```bash
curl "http://localhost:5000/snippet?keySubStr=react"
```

With tags:

```bash
curl "http://localhost:5000/snippet?tags=nestjs,mongodb"
```

With search + tags:

```bash
curl "http://localhost:5000/snippet?keySubStr=mongo&tags=nestjs,mongodb"
```

---

## 2. Get snippet by id

```http
GET /snippet/:id
```

Example:

```bash
curl http://localhost:5000/snippet/<snippet_id>
```

---

## 3. Create snippet

```http
POST /snippet
Content-Type: application/json
```

Example:

```bash
curl -X POST http://localhost:5000/snippet \
  -H "Content-Type: application/json" \
  -d '{
    "title": "MongoDB connection example",
    "content": "mongoose.connect(process.env.MONGODB_URI)",
    "tags": ["nestjs", "mongodb"],
    "type": "note"
  }'
```

Available `type` values:

```ts
"link" | "note" | "command";
```

---

## 4. Update snippet

```http
PATCH /snippet/:id
Content-Type: application/json
```

Example:

```bash
curl -X PATCH http://localhost:5000/snippet/<snippet_id> \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated title",
    "content": "Updated content",
    "tags": ["nestjs", "backend"],
    "type": "command"
  }'
```

---

## 5. Delete snippet

```http
DELETE /snippet/:id
```

Example:

```bash
curl -X DELETE http://localhost:5000/snippet/<snippet_id>
```

---

# Production build

## Backend

```bash
cd backend
npm run build
npm run start:prod
```

## Frontend

```bash
cd frontend
npm run build
npm run start
```

After that:

- frontend runs in production mode
- backend runs compiled NestJS app

---

# Notes

## Ports

By default:

- frontend: `3000`
- backend: `5000`

## Important

Frontend requests API using:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

If this variable is missing, client-side requests may go to the frontend origin instead of backend API.

---

# Validation

Frontend includes basic validation:

- title is required
- content is required
- at least one tag is required
- snippet type is required

Backend should also validate incoming DTO data.

---

# Pages

## Frontend routes

```bash
/                  -> redirect or home
/snippets          -> snippets list
/snippets/[id]     -> snippet details
/snippets/[id]/edit -> edit snippet
/snippets/create   -> create snippet
```

---

# Troubleshooting

## Frontend sends requests to port 3000 instead of 5000

Check `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Then restart frontend dev server.

## `ECONNREFUSED`

Usually means:

- backend is not running
- wrong port
- wrong API URL in frontend env

## MongoDB connection failed

Check:

- MongoDB is running
- `MONGODB_URI` is correct

---

# Author

Test assignment implementation by Sergey Belov.
