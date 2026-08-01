# StudentHub: Full-Stack Student Management System

**StudentHub** is a production-ready, enterprise-grade Student Lifecycle Management Platform. Developed using a decoupled modern architecture, it features a Spring Boot 3 secure REST API backend and a premium, responsive React.js single-page application dashboard. It is fully suitable for computer science portfolios, internships, and Java Full-Stack developer placements.

---

## Technical Stack

### Backend
* **Language & Core:** Java 17, Spring Boot 3.x
* **Security:** Spring Security 6, JWT Authentication, BCrypt Password Encryption
* **Database & Persistence:** MySQL 8, JPA/Hibernate ORM, H2 (for zero-config dev running)
* **API Documentation:** Springdoc OpenAPI / Swagger UI
* **Build & Testing:** Maven, JUnit 5, Mockito
* **Document Processing:** Apache POI (Excel reports), OpenPDF (PDF exports)

### Frontend
* **Core:** React.js (ES6+), HTML5, Vanilla CSS3 (Custom Design System tokens)
* **Routing & State:** React Router DOM (v6), Context State
* **API Client:** Axios (with interceptors mapping active JWT tokens)
* **Icons & Animation:** Lucide React, CSS Transitions & Keyframes
* **Build Tool:** Vite

---

## Key Features

1. **Dashboard Analytics:** Interactive metrics cards displaying counts of registered students, departments, and academic courses, accompanied by department distribution meters and recent registration activity tracking.
2. **Paginated Student Directory:** Table view with dynamic columns sorting, page limits, search term matching (by name, email), and drop-down selectors (by department, course, year).
3. **Advanced Export Services:** Compile student records into Excel tables (`.xlsx` format) using Apache POI, or render clean landscape report sheets in PDF format using OpenPDF (viewable directly in-browser).
4. **Spring Security & JWT Authentication:** REST routes are secured by stateless JWT tokens. Users must authenticate via admin credentials to access CRUD, search, or document download routes.
5. **Robust Form Validation:** Double-layered validations. Forms run client-side structure checks and map nested JSON API validation errors directly under specific fields if server-side constraint checks fail.
6. **Global Exception Handling:** `@RestControllerAdvice` translates entity conflicts, validations, or authorization breaches into standardized JSON error responses.
7. **Containerized Deployments:** Contains production multi-stage Dockerfiles for backend JAR generation and React/Nginx static distribution, orchestrated via `docker-compose.yml`.

---

## Project Directory Structure

```
Student Hub/
├── docker-compose.yml                 # Coordinates MySQL + API Backend + Web Frontend
├── StudentHub.postman_collection.json # API endpoints collection
├── studenthub-backend/                # Spring Boot 3 Backend
│   ├── pom.xml                        # Maven configuration
│   ├── Dockerfile                     # Multi-stage Java compile & Alpine run
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/studenthub/
│   │   │   │   ├── config/            # WebConfig, DataInitializer startup seeds
│   │   │   │   ├── controller/        # AuthController, StudentController REST routes
│   │   │   │   ├── dto/               # LoginRequest, AuthResponse, StudentDTO
│   │   │   │   ├── entity/            # User, Student JPA mappings
│   │   │   │   ├── exception/         # StudentNotFound, DuplicateEmail, GlobalAdvice
│   │   │   │   ├── repository/        # UserRepository, StudentRepository queries
│   │   │   │   ├── security/          # JwtUtils, Filter, CustomUserDetailsService
│   │   │   │   └── StudentHubApplication.java # Spring Boot entry
│   │   │   └── resources/
│   │   │       ├── application.properties     # Profiles and global settings
│   │   │       ├── application-dev.properties # In-memory H2 database properties
│   │   │       ├── application-prod.properties# Production MySQL database settings
│   │   │       └── schema.sql                 # MySQL setup schema script
│   │   └── test/                              # JUnit 5 & Mockito test specs
└── studenthub-frontend/               # Vite React Frontend
    ├── package.json                   # Dependency definitions
    ├── Dockerfile                     # Multi-stage Node compile & Nginx deployment
    ├── nginx.conf                     # Fallback routing configurations
    ├── index.html                     # Entry page containing titles
    └── src/
        ├── index.css                  # Modern Dark Slate & Glassmorphism themes
        ├── main.jsx                   # React mounting script
        ├── App.jsx                    # React Router & protected layout frames
        ├── components/                # Header, Sidebar, Toast components
        ├── pages/                     # Login, Dashboard, StudentList, Details, Forms
        └── services/                  # api.js Axios configuration & endpoints
```

---

## Setup & Running Locally

The project is preconfigured with a dual-profile database framework:
* **`dev` (Active by default):** Hooks to an in-memory H2 database. On boot, it automatically seeds administrator records and 10 mock student profiles. **No database setup is required to run and test immediately.**
* **`prod`:** Connects to a standard MySQL database (defined in `application-prod.properties` or environment variables).

### Prerequisites
1. **Node.js** (v18+) and **npm** installed.
2. **Java 17 JRE/JDK** (optional - if running natively, or you can use the portable JDK provided in the `tools` folder).

---

### Step 1: Run the Backend
You can build and run the backend using the Maven Wrapper script (`mvnw.cmd` on Windows / `./mvnw` on Unix).

1. Navigate to the backend directory:
   ```bash
   cd studenthub-backend
   ```
2. Build and run:
   ```bash
   # On Windows (runs using local portable JDK 17 if PATH is not configured)
   # If you use standard JDK, just execute:
   mvnw.cmd spring-boot:run
   ```
3. The API will start on **`http://localhost:8080`**.
4. Access the in-memory **H2 Console** at: `http://localhost:8080/h2-console`
   * **JDBC URL:** `jdbc:h2:mem:studenthubdb`
   * **Username:** `sa` | **Password:** *(leave blank)*
5. Access **Swagger UI API Documentation** at: `http://localhost:8080/swagger-ui.html`

---

### Step 2: Run the Frontend
1. Navigate to the frontend directory:
   ```bash
   cd studenthub-frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open your browser to **`http://localhost:5173`**.

---

## Running with Docker Compose

You can boot the entire stack (MySQL 8 database, Java API, and React/Nginx web server) with a single command.

1. Open a terminal in the root directory (where `docker-compose.yml` is located).
2. Execute the compose script:
   ```bash
   docker-compose up --build
   ```
3. The database container will spin up, verify it is healthy, trigger the Spring Boot backend to boot and run database migrations, and expose the compiled React client.
4. **Access points:**
   * **Frontend Application:** `http://localhost` (Port 80)
   * **Backend API Docs:** `http://localhost:8080/swagger-ui.html`
   * **MySQL Server:** `localhost:3306`

---

## Testing Credentials & API Walkthrough

* **Username:** `admin@studenthub.com`
* **Password:** `admin123`

### REST API Mappings
* **`POST /api/auth/login`:** Validates credentials and returns JWT.
* **`GET /api/students`:** Returns paginated students directory. Supports parameters:
  * `page`, `size`, `sortBy`, `sortDir`, `search`, `department`, `course`, `yearOfStudy`.
* **`GET /api/students/{id}`:** Fetches detail card metrics for ID.
* **`POST /api/students`:** Registers student record. Checks unique email constraint.
* **`PUT /api/students/{id}`:** Modifies student record.
* **`DELETE /api/students/{id}`:** Purges student profile.
* **`GET /api/students/stats`:** Fetch dashboard analytics.
* **`GET /api/students/export/excel`:** Download binary Excel sheet.
* **`GET /api/students/export/pdf`:** Returns landscape PDF stream.
