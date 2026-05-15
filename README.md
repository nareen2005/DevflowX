# 🚀 DevFlowX — DevOps Project Management & CI/CD Monitoring Platform

<div align="center">

![DevFlowX](https://img.shields.io/badge/DevFlowX-v1.0.0-6366f1?style=for-the-badge&logo=rocket&logoColor=white)
![Java](https://img.shields.io/badge/Java-21-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.5-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)
![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791?style=for-the-badge&logo=postgresql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Jenkins](https://img.shields.io/badge/Jenkins-CI%2FCD-D24939?style=for-the-badge&logo=jenkins&logoColor=white)

**A modern, enterprise-grade SaaS DevOps collaboration platform for teams to manage projects, track sprints, monitor CI/CD pipelines, and monitor Docker containers.**

[Features](#-features) · [Tech Stack](#-tech-stack) · [Quick Start](#-quick-start) · [Screenshots](#-screenshots) · [API Docs](#-api-documentation) · [CI/CD](#-cicd-pipelines)

</div>

---

## 🌟 Features

### 🔐 Authentication & Security
- JWT-based login/signup with refresh token mechanism
- Role-based access control (Admin, Manager, Developer)
- BCrypt password encryption
- Protected API endpoints

### 📋 Project Management
- Create/edit/delete project workspaces
- Team member management
- Project progress tracking with analytics
- Priority-based categorization

### 📌 Kanban Board
- **Drag-and-drop** task management
- 5 columns: Backlog → To Do → In Progress → Testing → Done
- Task priorities, tags, story points, due dates
- Assignee avatars and comment counts
- Trello/Jira-inspired modern UI

### 📊 Sprint Analytics
- Sprint planning and management
- **Burndown charts** with ideal vs actual
- **Velocity charts** across sprints
- Team productivity metrics and performance cards

### 🔄 CI/CD Pipeline Monitoring
- GitHub Actions & Jenkins build monitoring
- Animated pipeline stage progress bars
- Build status, duration, commit info
- Success/failure analytics

### 🐳 Docker Container Monitoring
- Container health monitoring dashboard
- CPU and memory usage tracking with charts
- Container status (Running/Stopped/Error)
- Restart counts, ports, and network info

### 📈 Analytics Dashboard
- Comprehensive platform metrics
- Monthly activity bar charts
- Deployment status pie charts
- Performance radar charts
- **GitHub-style productivity heatmap**

### 🔔 Notifications & Activity
- Real-time notification center
- Activity feed with timeline view
- Task, sprint, and pipeline alerts

---

## 🛠 Tech Stack

### Backend
| Technology | Purpose |
|-----------|---------|
| Java 21 | Core language |
| Spring Boot 3.2.5 | Application framework |
| Spring Security | Authentication & authorization |
| Spring Data JPA | Database ORM |
| PostgreSQL 16 | Relational database |
| JWT (JJWT 0.12.5) | Token-based authentication |
| Swagger/OpenAPI | API documentation |
| Spring Actuator | Health checks & monitoring |
| Lombok | Boilerplate reduction |
| JUnit 5 + Mockito | Testing framework |

### Frontend
| Technology | Purpose |
|-----------|---------|
| React 18 | UI framework |
| Vite 5 | Build tool |
| Tailwind CSS 3.4 | Utility-first styling |
| Recharts | Data visualization |
| Framer Motion | Animations |
| React Router 6 | Client-side routing |
| Axios | HTTP client |
| React Icons | Icon library |

### DevOps
| Technology | Purpose |
|-----------|---------|
| Docker | Containerization |
| Docker Compose | Multi-container orchestration |
| GitHub Actions | CI/CD automation |
| Jenkins | Pipeline automation |
| Nginx | Frontend reverse proxy |

---

## 📁 Project Structure

```
devflowX/
├── backend/
│   ├── src/main/java/com/devflowx/
│   │   ├── config/         # Security, CORS, Swagger, Data Seeder
│   │   ├── controller/     # REST API Controllers
│   │   ├── dto/            # Data Transfer Objects
│   │   ├── entity/         # JPA Entities
│   │   ├── exception/      # Global Exception Handling
│   │   ├── repository/     # Spring Data Repositories
│   │   ├── security/       # JWT Provider, Filters, Utils
│   │   └── service/        # Business Logic
│   ├── src/main/resources/
│   │   ├── application.yml
│   │   └── application-dev.yml
│   ├── src/test/           # Unit Tests
│   ├── Dockerfile
│   └── pom.xml
├── frontend/
│   ├── src/
│   │   ├── api/            # Axios Configuration
│   │   ├── components/     # Sidebar, Navbar
│   │   ├── context/        # Auth Context
│   │   ├── layouts/        # Dashboard Layout
│   │   └── pages/          # All Page Components
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── .github/workflows/ci.yml
├── docker-compose.yml
├── Jenkinsfile
├── .env
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites
- Java 21+ (JDK)
- Node.js 20+ & npm
- Maven 3.9+
- PostgreSQL 16+ (or use Docker)
- Docker & Docker Compose (optional)

### Option 1: Docker Compose (Recommended)

```bash
# Clone the repository
git clone https://github.com/yourusername/devflowx.git
cd devflowx

# Start all services
docker-compose up --build

# Access the application
# Frontend: http://localhost:3000
# Backend API: http://localhost:8080/api
# Swagger UI: http://localhost:8080/api/swagger-ui.html
```

### Option 2: Local Development

**Backend:**
```bash
cd backend

# Configure PostgreSQL (create database 'devflowx')
# Or use H2: add --spring.profiles.active=dev

mvn clean install
mvn spring-boot:run
# API runs on http://localhost:8080/api
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
# App runs on http://localhost:5173
```

### Demo Credentials
| Role | Username | Password |
|------|----------|----------|
| Admin | admin | admin123 |
| Manager | sarah | manager123 |
| Developer | mike | dev123 |

---

## 📸 Screenshots

> Add screenshots of each page to the `docs/screenshots/` folder

- [ ] Landing Page
- [ ] Login / Signup Page
- [ ] Dashboard with Analytics
- [ ] Kanban Board
- [ ] Sprint Analytics (Burndown + Velocity)
- [ ] CI/CD Pipeline Monitoring
- [ ] Docker Container Monitoring
- [ ] Analytics Dashboard
- [ ] Team Management
- [ ] Profile Settings
- [ ] Swagger UI
- [ ] Docker Containers Running
- [ ] GitHub Actions Workflow
- [ ] Jenkins Pipeline

---

## 📡 API Documentation

Access Swagger UI at: `http://localhost:8080/api/swagger-ui.html`

### Key Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/signup` | User registration |
| POST | `/api/auth/refresh` | Refresh token |
| GET | `/api/projects` | List all projects |
| POST | `/api/projects` | Create project |
| GET | `/api/tasks/project/{id}` | List project tasks |
| PATCH | `/api/tasks/{id}/status` | Update task status |
| GET | `/api/sprints/project/{id}` | List project sprints |
| GET | `/api/pipelines` | List recent pipelines |
| GET | `/api/containers` | List all containers |
| GET | `/api/analytics/dashboard` | Dashboard stats |
| GET | `/api/notifications` | User notifications |

---

## 🔄 CI/CD Pipelines

### GitHub Actions
Automatically triggers on push/PR to `main` and `develop`:
1. ☕ Backend Maven build & test
2. ⚛️ Frontend npm build
3. 🐳 Docker image builds

### Jenkins
Declarative pipeline with stages:
1. 📥 Clone Repository
2. ☕ Maven Build
3. 🧪 Run Tests
4. 📦 Package JAR
5. ⚛️ Frontend Build
6. 🐳 Build Docker Images
7. 🚀 Docker Compose Deploy
8. ✅ Health Check Validation

---

## 🔧 Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `DB_URL` | `jdbc:postgresql://localhost:5432/devflowx` | Database URL |
| `DB_USERNAME` | `postgres` | Database username |
| `DB_PASSWORD` | `postgres` | Database password |
| `JWT_SECRET` | `devflowx-super-secret...` | JWT signing key |
| `CORS_ORIGINS` | `http://localhost:5173` | Allowed CORS origins |

---

## 🔮 Future Enhancements
- [ ] WebSocket real-time notifications
- [ ] Email notifications integration
- [ ] File upload for task attachments
- [ ] Kubernetes deployment configs
- [ ] Prometheus + Grafana monitoring
- [ ] OAuth2 social login (Google, GitHub)
- [ ] Mobile responsive PWA
- [ ] Internationalization (i18n)

---

## 📝 License

This project is for educational and portfolio purposes.

---

<div align="center">
  <p>Built with ❤️ using Spring Boot, React, and Docker</p>
  <p><strong>DevFlowX</strong> — Ship Faster, Ship Better</p>
</div>
