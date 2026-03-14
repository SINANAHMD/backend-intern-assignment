# Backend Developer Intern Assignment

A complete full-stack project demonstrating a scalable REST API backend with authentication and role-based access control (RBAC), alongside a React frontend.

## 🚀 Tech Stack

**Backend:**
- **Python FastAPI**: High-performance asynchronous web framework
- **SQLAlchemy ORM**: Database interactions
- **SQLite**: Local relational database
- **JWT & Passlib (bcrypt)**: Secure authentication and password hashing
- **Pydantic**: Data validation and strict typing

**Frontend:**
- **React.js (Vite)**: Fast, modern UI library
- **Axios**: API requests with automatic interceptors
- **React Router**: Client-side routing

## 📂 Project Structure

```
backend_intern_assignment/
├── backend/
│   ├── app/
│   │   ├── routers/       # API route handlers
│   │   ├── main.py        # FastAPI application entry point
│   │   ├── database.py    # SQLAlchemy setup
│   │   ├── models.py      # Database schemas
│   │   ├── schemas.py     # Pydantic validation schemas
│   │   ├── auth.py        # Authentication logic
│   │   ├── security.py    # Password hashing and JWT helpers
│   │   ├── dependencies.py# FastAPI dependencies (Sessions, Current User)
│   │   └── config.py      # App configurations
│   ├── requirements.txt
│   └── venv/              # Python virtual environment
├── frontend/
│   ├── src/
│   │   ├── api/           # Axios API configuration
│   │   ├── pages/         # React pages (Login, Register, Dashboard)
│   │   ├── App.jsx        # App routing hierarchy
│   │   └── main.jsx       # React entry point
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## ⚙️ Setup Instructions

### Backend Subsystem

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create and activate a Virtual Environment (if not already done):
   ```bash
   python -m venv venv
   # Windows:
   .\venv\Scripts\activate
   # macOS/Linux:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Start the FastAPI server:
   ```bash
   uvicorn app.main:app --reload
   ```

*The backend server will run at http://127.0.0.1:8000.*

### Frontend Subsystem

1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install NodeJS dependencies:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```

*The frontend server will run at http://localhost:5173.*

## 📖 API Documentation

Once the backend is running, you can explore the interactive API documentation (Swagger UI) at:
**[http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)**

### Key Endpoints:
- `POST /api/v1/auth/register` - Register a new user (`user` or `admin` roles)
- `POST /api/v1/auth/login` - Authenticate and receive a JWT Bearer token
- `GET /api/v1/tasks` - Fetch tasks (users see their own, admins see all)
- `POST /api/v1/tasks` - Create a new task (assigned to the current user)
- `PUT /api/v1/tasks/{id}` - Update a task (must be the owner)
- `DELETE /api/v1/tasks/{id}` - Delete a task (must be owner OR admin)

## 📈 Scalability & Future Improvements

To prepare this application for high-traffic production environments, the following architectural enhancements are recommended:

1. **Microservices Architecture:** As the application footprint grows, split `auth` and `tasks` into dedicated microservices, utilizing an API Gateway to properly route and balance requests.
2. **PostgreSQL / Relational Scaling:** Migrate from the localized `SQLite` database to a dedicated `PostgreSQL` instance. Utilize read replicas for high-read throughput.
3. **Redis Caching:** Implement Redis to cache frequently accessed data, like task lists or user sessions/roles, to reduce database latency.
4. **Docker Containerization:** Create `Dockerfile` and `docker-compose.yml` configurations to ensure consistent deployments across staging and production environments.
5. **Kubernetes Deployment:** Orchestrate the containers using Kubernetes to easily autoscale pods based on CPU/Memory usage and handle load balancing across nodes automatically.
6. **Task Queues:** Integrate Celery or RabbitMQ to offload heavy background operations (like sending welcome emails upon registration) out of the main request-response cycle.
