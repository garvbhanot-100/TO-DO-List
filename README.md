# To-Do List App

A simple To-Do List app made with React, Node.js, Express and MongoDB.

You can add, edit, delete and search tasks, and mark them as completed.

## Folder structure

- `server.js` - starts the server and connects to MongoDB
- `routes` - API routes
- `controllers` - checks the request and sends the response
- `services` - database queries
- `models` - task schema
- `frontend` - React app

## How to run

You need Node.js and MongoDB (installed on your computer, or a free MongoDB Atlas cluster).

### Backend

```
npm install
npm start
```

It runs on http://localhost:5000

### Frontend

Open a second terminal.

```
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

## Environment variables

Backend `.env` file (in the main folder):

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/todoapp
```

For Atlas, put your Atlas connection string in `MONGO_URI`.

Frontend: `VITE_API_URL` is only needed after hosting. Example:

```
VITE_API_URL=https://your-backend.onrender.com/api/tasks
```

## APIs

| Method | URL | Work | Body |
|---|---|---|---|
| GET | /api/tasks | get all tasks | |
| GET | /api/tasks?search=milk | search by title | |
| GET | /api/tasks/:id | get one task | |
| POST | /api/tasks | add a task | `{ "title": "Buy milk", "description": "2 packets" }` |
| PUT | /api/tasks/:id | edit a task | `{ "title": "Buy bread" }` |
| PATCH | /api/tasks/:id/status | change status | `{ "status": "completed" }` |
| DELETE | /api/tasks/:id | delete a task | |

## Hosting

Backend on Render (Web Service):
- Build command: `npm install`
- Start command: `npm start`
- Add `MONGO_URI` in environment variables (use Atlas)

Frontend on Netlify:
- Base directory: `frontend`
- Build command: `npm run build`
- Publish directory: `frontend/dist`
- Add `VITE_API_URL` in environment variables

## Challenges I faced

- The frontend and backend run on different ports, so the browser blocks the requests. I used the `cors` package to fix this.
- Searching with symbols like `(` can break the search, so I escape these symbols first.
- A wrong task id gave a confusing database error, so I check the id before searching.
- Sending wrong JSON showed a long error page, so I added a small error handler.
- The list should always match the database, so I load the tasks again after every change.

## Live links

- Frontend:
- Backend:
