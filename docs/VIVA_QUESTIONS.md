# 🎓 DevFlowX — Viva Questions & Answers

## 1. Docker

**Q: What is Docker?**
A: Docker is an open-source platform for developing, shipping, and running applications inside containers. Containers are lightweight, standalone, executable packages that include everything needed to run an application: code, runtime, system tools, libraries, and settings.

**Q: What is a Docker container vs a Docker image?**
A: A Docker **image** is a read-only template with instructions for creating a container (like a class). A **container** is a running instance of an image (like an object). You can create multiple containers from the same image.

**Q: What is a multi-stage Docker build?**
A: Multi-stage builds use multiple `FROM` statements in a Dockerfile. Each stage can use a different base image. This allows you to use a full build environment (e.g., JDK) in one stage and copy only the compiled output to a smaller runtime image (e.g., JRE), reducing final image size significantly.

**Q: How is Docker used in DevFlowX?**
A: DevFlowX uses multi-stage Docker builds for both backend (JDK build → JRE runtime) and frontend (Node build → Nginx serve). The `docker-compose.yml` orchestrates three containers: PostgreSQL, Spring Boot backend, and React frontend with health checks.

---

## 2. Docker Compose

**Q: What is Docker Compose?**
A: Docker Compose is a tool for defining and running multi-container Docker applications using a YAML file (`docker-compose.yml`). It allows you to configure all services, networks, and volumes in one file and start everything with a single command.

**Q: What is the difference between Docker and Docker Compose?**
A: Docker runs individual containers. Docker Compose manages multiple containers as a group. Compose handles inter-container networking, dependency ordering, shared volumes, and environment configuration automatically.

**Q: Explain the docker-compose.yml in DevFlowX.**
A: It defines three services: `postgres` (database with health check), `backend` (Spring Boot depending on healthy postgres), and `frontend` (React/Nginx depending on backend). It uses a custom bridge network, persistent volume for database data, and environment variables from `.env`.

---

## 3. Maven

**Q: What is Maven?**
A: Apache Maven is a build automation and project management tool for Java projects. It uses a Project Object Model (POM) file (`pom.xml`) to manage dependencies, build lifecycle, and project configuration.

**Q: What is the Maven build lifecycle?**
A: The default lifecycle has phases: `validate` → `compile` → `test` → `package` → `verify` → `install` → `deploy`. Each phase executes all preceding phases. For example, `mvn package` will validate, compile, test, then package the JAR.

**Q: What is pom.xml?**
A: The Project Object Model file that contains project configuration: dependencies, plugins, build settings, groupId, artifactId, version, and properties. Maven reads this to build the project.

---

## 4. Jenkins

**Q: What is Jenkins?**
A: Jenkins is an open-source automation server used for continuous integration and continuous delivery (CI/CD). It automates building, testing, and deploying software using pipelines.

**Q: What is a Jenkinsfile?**
A: A Jenkinsfile is a text file containing the definition of a Jenkins Pipeline. It uses either declarative or scripted syntax to define build stages, steps, and post-build actions. It's stored in the project repository for version control ("Pipeline as Code").

**Q: What is a Declarative vs Scripted Pipeline?**
A: **Declarative** uses a structured syntax with `pipeline {}`, `stages {}`, `steps {}` blocks — easier to read and maintain. **Scripted** uses Groovy code with `node {}` blocks — more flexible but more complex. DevFlowX uses declarative.

**Q: Explain the Jenkins pipeline stages in DevFlowX.**
A: 8 stages: (1) Clone Repository, (2) Backend Maven Build, (3) Run Tests, (4) Package JAR, (5) Frontend Build, (6) Build Docker Images (parallel), (7) Docker Compose Deploy, (8) Health Check Validation.

---

## 5. GitHub Actions

**Q: What is GitHub Actions?**
A: GitHub Actions is a CI/CD platform built into GitHub that automates workflows directly from your repository. Workflows are defined in YAML files under `.github/workflows/` and triggered by events like push, pull request, or schedule.

**Q: Difference between Jenkins and GitHub Actions?**
A: Jenkins is self-hosted (you manage the server), highly customizable, plugin-based. GitHub Actions is cloud-hosted (managed by GitHub), uses YAML config, tightly integrated with GitHub repos. Jenkins is better for complex enterprise pipelines; GitHub Actions is simpler for GitHub-hosted projects.

**Q: Explain the CI/CD workflow in DevFlowX.**
A: Triggers on push/PR to main/develop. Three jobs: (1) Backend — Maven build & test, (2) Frontend — npm install & build, (3) Docker — build images (only on main branch). Uses caching for Maven and npm.

---

## 6. Spring Boot

**Q: What is Spring Boot?**
A: Spring Boot is a framework that simplifies Spring application development with auto-configuration, embedded servers, and opinionated defaults. It allows rapid development of production-ready applications with minimal configuration.

**Q: What is Spring Data JPA?**
A: An abstraction layer over JPA/Hibernate that simplifies database operations. By defining repository interfaces extending `JpaRepository`, you get CRUD operations without writing SQL. Custom queries use method naming conventions or `@Query` annotation.

**Q: What is Spring Security?**
A: A framework for authentication and authorization in Spring applications. In DevFlowX, it's configured with JWT token-based stateless authentication, BCrypt password encoding, and role-based access control.

**Q: What is `@RestController` vs `@Controller`?**
A: `@RestController` combines `@Controller` and `@ResponseBody` — every method returns data (JSON) directly. `@Controller` is for MVC views (HTML pages). In REST APIs, we use `@RestController`.

---

## 7. JWT Authentication

**Q: What is JWT?**
A: JSON Web Token is a compact, URL-safe token format for securely transmitting information between parties. It has three parts: Header (algorithm), Payload (claims/data), and Signature (verification). It's self-contained — the server doesn't need to store session data.

**Q: How does JWT auth work in DevFlowX?**
A: (1) User sends credentials to `/auth/login`, (2) Server validates and returns access token + refresh token, (3) Client stores tokens and sends access token in `Authorization: Bearer <token>` header, (4) Server validates token on each request via JwtAuthenticationFilter, (5) When access token expires, client uses refresh token to get a new one.

**Q: Why JWT over sessions?**
A: JWT is stateless (no server-side storage needed), scalable across multiple servers, works well with SPAs and mobile apps, and supports microservices architecture. Sessions require server-side storage and sticky sessions.

---

## 8. React

**Q: What is React?**
A: A JavaScript library for building user interfaces using components. It uses a virtual DOM for efficient updates, JSX syntax for combining HTML with JavaScript, and a unidirectional data flow architecture.

**Q: What is the Context API?**
A: React's built-in state management for sharing data across components without prop drilling. In DevFlowX, `AuthContext` provides user authentication state (user, login, logout) to all components.

**Q: What is React Router?**
A: A library for client-side routing in React SPAs. It enables navigation between pages without full page reloads. DevFlowX uses nested routes with protected route wrappers.

---

## 9. Tailwind CSS

**Q: What is Tailwind CSS?**
A: A utility-first CSS framework that provides low-level utility classes (like `flex`, `p-4`, `bg-blue-500`) to build designs directly in HTML/JSX without writing custom CSS. It's highly customizable via `tailwind.config.js`.

**Q: Why Tailwind over traditional CSS?**
A: Faster development, consistent design tokens, no CSS file management, smaller production bundles (unused classes are purged), and easier responsive design with breakpoint prefixes (`md:`, `lg:`).

---

## 10. CI/CD Concepts

**Q: What is CI/CD?**
A: **Continuous Integration (CI)**: Automatically building and testing code on every commit/merge. **Continuous Delivery (CD)**: Automatically deploying tested code to staging/production. Together, they enable rapid, reliable software delivery.

**Q: What are the benefits of CI/CD?**
A: Faster release cycles, early bug detection, consistent builds, reduced manual errors, automated testing, reproducible deployments, and team confidence in deployments.

---

## 11. REST APIs

**Q: What is a REST API?**
A: REpresentational State Transfer API — an architectural style for web services using HTTP methods (GET, POST, PUT, DELETE, PATCH) to perform CRUD operations on resources. It's stateless, uses standard HTTP status codes, and typically exchanges JSON data.

**Q: What HTTP status codes are used?**
A: 200 (OK), 201 (Created), 400 (Bad Request), 401 (Unauthorized), 403 (Forbidden), 404 (Not Found), 500 (Internal Server Error).

---

## 12. Kanban & Agile

**Q: What is Kanban?**
A: A visual workflow management method using a board with columns representing process stages (Backlog → To Do → In Progress → Testing → Done). Tasks move through columns as work progresses, limiting work-in-progress.

**Q: What is Agile methodology?**
A: An iterative software development approach emphasizing collaboration, flexibility, customer feedback, and delivering working software in short cycles (sprints). Frameworks include Scrum, Kanban, and XP.

**Q: What is a Sprint?**
A: A fixed time period (usually 1-4 weeks) in Scrum where a team works to complete a set of planned tasks. Each sprint has a goal, planning session, daily standups, review, and retrospective.

---

## 13. Containerization vs Virtualization

**Q: Container vs Virtual Machine?**
A: Containers share the host OS kernel, are lightweight (MBs), start in seconds, and isolate at the process level. VMs have their own OS, are heavier (GBs), take minutes to start, and isolate at the hardware level. Containers are better for microservices; VMs for full OS isolation.

---

## 14. Monitoring

**Q: Why monitor containers?**
A: To ensure application health, detect performance issues, track resource usage (CPU, memory), identify failed services, plan capacity, and maintain SLA compliance.

**Q: What is a health check?**
A: An endpoint or command that verifies a service is running correctly. Docker and Spring Actuator both support health checks. DevFlowX uses `/api/actuator/health` for backend and wget for container health checks.
