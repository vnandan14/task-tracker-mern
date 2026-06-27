# Task Tracker MERN App

A full-stack task tracker built with React, Node.js, Express.js, and MongoDB.

## Features

- Create, view, update, and delete tasks
- REST API with Express
- MongoDB integration with Mongoose
- Form validation on frontend and backend
- Responsive React UI
- Dynamic updates without page refresh
- Filtering by status and priority
- Sorting by creation date, due date, priority, and title
- Environment-variable based configuration

## Project Structure

```text
task-tracker-mern/
  client/   React + Vite frontend
  server/   Node.js + Express + MongoDB backend
```

## Local Setup

1. Install dependencies:

```bash
npm install
npm run install:all
```

2. Create backend environment file:

```bash
cp server/.env.example server/.env
```

3. Update `server/.env`:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/task_tracker
CLIENT_URL=http://localhost:5173
PORT=5001
```

4. Create frontend environment file:

```bash
cp client/.env.example client/.env
```

5. Start both apps:

```bash
npm run dev
```

Frontend: `http://localhost:5173`

Backend health check: `http://localhost:5001/api/health`

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | Server health check |
| GET | `/api/tasks` | Get tasks with optional `status`, `priority`, `sortBy`, `order`, and `search` query params |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Deploy

### Backend on Render

1. Push this project to GitHub.
2. Create a MongoDB Atlas cluster and copy the connection string.
3. Create a new Render Web Service using the repository.
4. Set:
   - Root Directory: `server`
   - Build Command: `npm install`
   - Start Command: `npm start`
5. Add environment variables:
   - `MONGODB_URI`
   - `CLIENT_URL` with your deployed frontend URL
   - `NODE_ENV=production`

### Frontend on Vercel

1. Import the same GitHub repository in Vercel.
2. Set:
   - Root Directory: `client`
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. Add environment variable:
   - `VITE_API_URL=https://your-backend-url.onrender.com/api`

After both deployments are live, update Render's `CLIENT_URL` to the final Vercel URL.

## Notes

- The included `render.yaml` can also be used as a starting point for Render.
- Do not commit real `.env` files. Use the provided `.env.example` files.
