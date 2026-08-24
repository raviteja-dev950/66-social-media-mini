# 📱 Project 66 – Full Stack Social Media Mini (Vibe) | Spring Boot + Oracle 11g + React + JWT + Docker | Instagram Clone

<p align="left">
<img src="https://img.shields.io/badge/React-18.0.0-61DAFB?logo=react&logoColor=white" alt="React 18.0.0">
<img src="https://img.shields.io/badge/Java-17-E76F00?logo=openjdk&logoColor=white" alt="Java 17">
<img src="https://img.shields.io/badge/Spring%20Boot-3.2.5-6DB33F?logo=springboot&logoColor=white" alt="Spring Boot 3.2.5">
<img src="https://img.shields.io/badge/Oracle-11g%20XE-F80000?logo=oracle&logoColor=white" alt="Oracle 11g XE">
<img src="https://img.shields.io/badge/JWT-Auth-000000?logo=jsonwebtokens&logoColor=white" alt="JWT Auth">
<img src="https://img.shields.io/badge/Docker-Enabled-2496ED?logo=docker&logoColor=white" alt="Docker Enabled">
<img src="https://img.shields.io/badge/Vite-5.0-646CFF?logo=vite&logoColor=white" alt="Vite 5.0">
<img src="https://img.shields.io/badge/Status-Completed-20B000" alt="Completed">
</p>

---

# 📖 Project Overview

**Full Stack Social Media Mini (Vibe)** is **Project 66** of **Tier 7 – Full Stack Integration**, developed using **Spring Boot 3.2.5**, **Oracle 11g Express**, **Spring Data JPA**, **Hibernate**, **Spring Security with JWT Authentication**, and **React 18 + Vite + Axios + Context API**.

React frontend runs on **port 5173** and communicates with the Spring Boot REST API running on **port 9596** through Axios.

The backend provides REST endpoints for:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/posts`
- `POST /api/posts`
- `POST /api/posts/{id}/like`
- `POST /api/posts/{id}/comments`
- `GET /api/posts/{id}/comments`
- `DELETE /api/posts/{id}`

The frontend displays:

- Vibe header with colorful gradient V logo
- Register and Login pages with Instagram-style UI
- Instagram-style Stories bar with gradient borders
- Feed page with gradient post cards, like, comment, save, share
- Create post modal
- Double-click heart animation (Instagram style)
- Suggestions sidebar (who to follow)
- Guest browsing blocked (JWT required for feed)

This project uses a **monorepo architecture with Docker + docker-compose** containing both backend and frontend, meeting Tier 7 GitHub Goal: Dockerfiles, docker-compose.

---

# ✨ Features

## 🔐 Authentication

- Register with username, email, password (BCrypt hashed)
- Login returns a signed JWT token
- Token stored in browser localStorage, auto-attached to every API call via Axios interceptor
- Feed, Post, Like, Comment endpoints protected with Spring Security + JWT filter
- Auto-redirect to login if token expired

## 📱 Feed (Instagram Clone)

- Fetches all posts from Oracle via REST, ordered by newest first
- Instagram Stories bar (static mock with gradient borders)
- Post card: user avatar gradient, username, time ago (2m ago), caption with gradient background
- Double-click to like with heart pop animation
- Like button with filled animation and like count
- Comment modal, Save, Share icons
- Suggestions sidebar on right (Instagram style)

## ➕ Create Post

- Create post button opens modal
- Enter caption, creates post tied to logged-in user via JWT
- Appears instantly on top of feed

## 💬 Comments & Likes

- Comment on any post, view all comments
- Like with animation, unlike supported
- Per-user like (one like per user per post, toggle logic)

---

# 🛠 Technologies Used

| Technology | Version |
|---|---|
| React | 18.0.0 |
| Java | 17 |
| Spring Boot | 3.2.5 |
| Spring Data JPA / Hibernate | 6.3.1 |
| Spring Security | 6.2.4 |
| JJWT (JSON Web Token) | 0.12.6 |
| Oracle Database | 11g Express Edition |
| Axios | 1.6+ |
| React Router DOM | 6+ |
| Vite | 5.0 |
| Docker | Latest |
| Docker Compose | 3.8 |
| Maven | 3.9+ |

---

# 📂 Project Structure

```text
66-social-media/
│
├── backend/
│   └── 66-social-media-backend/
│       ├── Dockerfile
│       ├── src/main/java/com/raviteja/socialmedia/
│       │   ├── SocialMediaApplication.java
│       │   ├── config/
│       │   │   ├── SecurityConfig.java
│       │   │   └── CorsConfig.java
│       │   ├── security/
│       │   │   ├── JwtUtil.java
│       │   │   └── JwtAuthFilter.java
│       │   ├── controller/
│       │   │   ├── AuthController.java
│       │   │   └── PostController.java
│       │   ├── entity/
│       │   │   ├── User.java
│       │   │   ├── Post.java
│       │   │   ├── Comment.java
│       │   │   └── Like.java
│       │   ├── repository/
│       │   │   ├── UserRepository.java
│       │   │   ├── PostRepository.java
│       │   │   ├── CommentRepository.java
│       │   │   └── LikeRepository.java
│       │   ├── service/
│       │   │   └── PostService.java
│       │   └── dto/
│       │       ├── LoginRequest.java
│       │       └── RegisterRequest.java
│       ├── src/main/resources/
│       │   └── application.properties
│       └── pom.xml
│
├── frontend/
│   └── 66-social-media-frontend/
│       ├── Dockerfile
│       ├── src/
│       │   ├── api/
│       │   │   └── api.js
│       │   ├── context/
│       │   │   └── AuthContext.jsx
│       │   ├── pages/
│       │   │   ├── Feed.jsx
│       │   │   ├── Login.jsx
│       │   │   └── Register.jsx
│       │   ├── components/
│       │   │   ├── PostCard.jsx
│       │   │   ├── Stories.jsx
│       │   │   └── Suggestions.jsx
│       │   ├── App.jsx
│       │   ├── main.jsx
│       │   └── index.css
│       ├── package.json
│       └── vite.config.js
│
├── screenshots/
│   ├── demo1.png
│   ├── demo2.png
│   ├── demo3.png
│   └── demo4.png
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

---

# ▶ How to Run

## 1. Clone Repository

```bash
git clone https://github.com/raviteja-dev950/66-social-media.git
cd 66-social-media
```

## 2. Backend - Oracle Setup

Oracle 11g does not support IDENTITY. Create sequence manually:

```sql
CREATE SEQUENCE MY_SEQ START WITH 1 INCREMENT BY 1;
SELECT * FROM APP_USER;
SELECT * FROM POSTS;
```

application.properties:

```properties
server.port=9596
spring.datasource.url=jdbc:oracle:thin:@localhost:1521:xe
spring.datasource.username=system
spring.datasource.password=oracle
spring.jpa.hibernate.ddl-auto=update
```

Run:

```bash
cd backend/66-social-media-backend
mvnw.cmd clean package -Dmaven.test.skip=true
java -jar target/*.jar
```

Backend:

```text
http://localhost:9596/api/posts
```

## 3. Frontend

```bash
cd frontend/66-social-media-frontend
npm install
npm install axios react-router-dom
npm run dev
```

Frontend:

```text
http://localhost:5173
```

## 4. Axios (with JWT interceptor)

```javascript
const api = axios.create({
  baseURL: "http://localhost:9596/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

## 5. Docker (Tier 7 Goal)

```bash
docker-compose up --build
```

Frontend: http://localhost:5173
Backend: http://localhost:9596

---

# 🔄 Application Flow

```text
User
 │
 ▼
React Vibe UI (5173)
 │
 ├── Register / Login (Public)
 ├── Stories Bar (Mock)
 ├── Feed with Posts (JWT required)
 ├── Create Post (JWT required)
 ├── Like with double-click animation (JWT required)
 └── Comment (JWT required)
 │
 ▼
Axios (JWT attached automatically)
 │
 ▼
Spring Boot API (9596)
 │
 ├── /auth/register, /auth/login (public)
 ├── /posts (GET, POST) (JWT protected)
 ├── /posts/{id}/like (JWT protected)
 └── /posts/{id}/comments (JWT protected)
 │
 ▼
Hibernate + MY_SEQ Sequence Generator
 │
 ▼
Oracle 11g XE (APP_USER, POSTS, COMMENTS, LIKES)
```

---

# 🧪 API Testing

## Test Backend

```bash
curl http://localhost:9596/api/posts
```

## Register

```bash
curl -X POST http://localhost:9596/api/auth/register -H "Content-Type: application/json" -d "{\"username\":\"Raviteja\",\"email\":\"ravi@test.com\",\"password\":\"test123\"}"
```

## Login

```bash
curl -X POST http://localhost:9596/api/auth/login -H "Content-Type: application/json" -d "{\"email\":\"ravi@test.com\",\"password\":\"test123\"}"
```

## Create Post (JWT required)

```bash
curl -X POST http://localhost:9596/api/posts -H "Content-Type: application/json" -H "Authorization: Bearer YOUR_TOKEN" -d "{\"caption\":\"Hello Everyone Good Morning\"}"
```

## Like Post (JWT required)

```bash
curl -X POST http://localhost:9596/api/posts/1/like -H "Authorization: Bearer YOUR_TOKEN"
```

## Add Comment (JWT required)

```bash
curl -X POST http://localhost:9596/api/posts/1/comments -H "Content-Type: application/json" -H "Authorization: Bearer YOUR_TOKEN" -d "{\"text\":\"Nice post!\"}"
```

---

# 📡 API Endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/posts` | JWT Required |
| POST | `/api/posts` | JWT Required |
| POST | `/api/posts/{id}/like` | JWT Required |
| POST | `/api/posts/{id}/comments` | JWT Required |
| GET | `/api/posts/{id}/comments` | JWT Required |
| DELETE | `/api/posts/{id}` | JWT Required |

---

# 🗄 Database Note

Oracle 11g does not support `GenerationType.IDENTITY`. Every entity (`User`, `Post`, `Comment`, `Like`) uses a **sequence-based ID strategy with MY_SEQ** instead, which is fully compatible with Oracle 11g XE.

Fixed `ORA-01400: cannot insert NULL into ID` by creating sequence:

```sql
CREATE SEQUENCE MY_SEQ START WITH 1 INCREMENT BY 1;
```

Verified in SQL*Plus:

```sql
SELECT * FROM APP_USER;
SELECT * FROM POSTS;
SELECT * FROM COMMENTS;
SELECT * FROM LIKES;
SELECT MY_SEQ.NEXTVAL FROM DUAL;
```

---

# 📸 Screenshots

#### 1. Register Page - Vibe Branding with Colorful Gradient V Logo
![demo1](screenshots/demo1.png)

#### 2. Register Success Popup - Account Created
![demo2](screenshots/demo2.png)

#### 3. Login Page - Same Instagram Style Layout
![demo3](screenshots/demo3.png)

#### 4. Feed Page - Instagram Clone with Stories, Gradient Posts, Likes, Suggestions
![demo4](screenshots/demo4.png)

#### 5 Backend Working
![demo5](screenshots/demo5.png)



---

# 🎯 Learning Outcomes

- Spring Boot REST APIs with Spring Security + JWT authentication
- Stateless auth with custom `OncePerRequestFilter` (`JwtAuthFilter`)
- BCrypt password hashing and JWT token generation/validation
- Oracle 11g sequence-based primary key generation with MY_SEQ
- Fixing ORA-01400 error - deep understanding of Oracle vs MySQL ID generation
- Instagram-style UI - double-click like with heart pop animation using React state
- Stories bar with gradient borders, Post cards with gradient backgrounds
- Time ago logic (2m ago, 5h ago)
- Docker + docker-compose for full stack deployment - Tier 7 Goal
- Monorepo architecture with backend/frontend separation
- Axios interceptors for automatic JWT header injection
- Protected routes with JWT on both backend and frontend

---

# 🚀 Future Enhancements

- Follow/Unfollow users
- Direct Messages (WebSocket)
- Image upload with S3 or local storage
- Notifications (like, comment)
- Explore page with search
- Reels / Video posts
- Deploy to AWS EC2 + S3 + RDS
- Add Redis for feed caching

---

# 👨💻 Author

**Ravi Teja**

**Java Full Stack Developer**

**100 Java Full Stack Projects Challenge**

**Project 66 / 100**

**Tier 7 – Full Stack Integration**

---

# ⭐ Support

If you found this project helpful, consider giving it a ⭐ Star on GitHub.

## Single Repo with Docker

```text
https://github.com/raviteja-dev950/66-social-media
```

## Backend

```text
backend/66-social-media-backend/
Port: 9596
Docker: openjdk:17-jdk-slim
```

## Frontend

```text
frontend/66-social-media-frontend/
Port: 5173
Docker: node:18-alpine
```

## Docker

```text
docker-compose up --build
```
