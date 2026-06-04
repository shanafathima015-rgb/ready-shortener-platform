# 🔗 URL Shortener & Analytics Platform

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.x-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-8.x-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A **production-ready** URL Shortener & Analytics Platform built with **Node.js**, **Express**, and **MongoDB**. Features JWT authentication, real-time click tracking, geographic analytics, QR code generation, password-protected links, link expiration, and interactive Swagger documentation.

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [API Documentation](#-api-documentation)
- [Database Schema](#-database-schema)
- [Security](#-security)
- [Deployment](#-deployment)
- [Bonus Features](#-bonus-features)
- [License](#-license)

---

## 🌟 Overview

This platform allows authenticated users to shorten URLs, track clicks with detailed analytics (geographic location, browser, device, referrer), manage links through a dashboard, and generate QR codes — all behind a secure, rate-limited REST API with interactive Swagger documentation.

---

## ✨ Features

| Feature                        | Description                                                    |
| ------------------------------ | -------------------------------------------------------------- |
| 🔐 **User Authentication**    | Register, login, and profile access secured with JWT tokens    |
| 🔗 **URL Shortening**         | Generate short URLs with optional custom aliases               |
| 📊 **Click Tracking**         | Track every click with IP, browser, OS, device, geo, referrer  |
| 📈 **Analytics Dashboard**    | Aggregated stats — top performers, browsers, countries, trends |
| 📱 **QR Code Generation**     | Generate downloadable QR codes for any shortened URL           |
| ⏰ **Link Expiration**        | Set optional expiry dates on short links                       |
| 🔒 **Password Protected**     | Protect sensitive links with a password                        |
| 🛡️ **Rate Limiting**         | Global, auth, and URL-creation rate limiters                   |
| 🔧 **Security Hardened**      | Helmet headers, CORS, input validation, bcrypt hashing         |
| 📄 **Swagger API Docs**       | Interactive OpenAPI 3.0 documentation at `/api-docs`           |

---

## 🛠️ Tech Stack

| Category          | Technology                                      | Version   |
| ----------------- | ----------------------------------------------- | --------- |
| **Runtime**       | [Node.js](https://nodejs.org/)                  | 18+       |
| **Framework**     | [Express.js](https://expressjs.com/)            | ^4.21.0   |
| **Database**      | [MongoDB](https://www.mongodb.com/) + [Mongoose](https://mongoosejs.com/) | ^8.6.0 |
| **Auth**          | [jsonwebtoken](https://github.com/auth0/node-jsonwebtoken) | ^9.0.2 |
| **Hashing**       | [bcryptjs](https://github.com/dcodeIO/bcrypt.js) | ^2.4.3  |
| **ID Generation** | [nanoid](https://github.com/ai/nanoid)          | ^5.0.7    |
| **QR Codes**      | [qrcode](https://github.com/soldair/node-qrcode) | ^1.5.4  |
| **Geo Lookup**    | [geoip-lite](https://github.com/bluesmoon/node-geoip) | ^1.4.10 |
| **User Agent**    | [ua-parser-js](https://github.com/nicedoc/ua-parser-js) | ^1.0.38 |
| **API Docs**      | [swagger-jsdoc](https://github.com/Surnet/swagger-jsdoc) + [swagger-ui-express](https://github.com/scottie1984/swagger-ui-express) | ^6.2.8 / ^5.0.1 |
| **Rate Limiting** | [express-rate-limit](https://github.com/express-rate-limit/express-rate-limit) | ^7.4.0 |
| **Security**      | [helmet](https://helmetjs.github.io/)           | ^7.1.0    |
| **Validation**    | [express-validator](https://express-validator.github.io/) | ^7.2.0 |
| **Dev**           | [nodemon](https://nodemon.io/)                  | ^3.1.4    |

---

## 📁 Project Structure

```
url-shortener-platform/
├── docs/
│   └── swagger.js              # Swagger/OpenAPI configuration
├── src/
│   ├── config/
│   │   ├── db.js               # MongoDB connection setup
│   │   └── env.js              # Environment variable loader
│   ├── controllers/
│   │   ├── analytics.controller.js   # Analytics endpoints logic
│   │   ├── auth.controller.js        # Auth endpoints logic
│   │   ├── dashboard.controller.js   # Dashboard endpoint logic
│   │   └── url.controller.js         # URL CRUD & redirect logic
│   ├── middleware/
│   │   ├── auth.middleware.js  # JWT authentication guard
│   │   ├── rateLimiter.js     # Rate limiting (global, auth, URL)
│   │   └── validate.js        # express-validator rules
│   ├── models/
│   │   ├── Click.js           # Click tracking schema
│   │   ├── Url.js             # URL document schema
│   │   └── User.js            # User document schema
│   ├── routes/
│   │   ├── analytics.routes.js     # /api/analytics routes
│   │   ├── auth.routes.js          # /api/auth routes
│   │   ├── dashboard.routes.js     # /api/dashboard routes
│   │   └── url.routes.js           # /api/urls routes
│   ├── services/
│   │   ├── analytics.service.js    # Analytics aggregation logic
│   │   ├── qrcode.service.js       # QR code generation
│   │   └── url.service.js          # URL creation & lookup logic
│   ├── utils/
│   │   ├── errors.js          # Custom API error classes
│   │   └── shortId.js         # Short ID generation (nanoid)
│   ├── app.js                 # Express app setup & middleware
│   └── server.js              # Server entry point
├── .env.example               # Environment variable template
├── .gitignore                 # Git ignore rules
├── package.json               # Dependencies & scripts
└── README.md                  # You are here!
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ — [Download](https://nodejs.org/)
- **MongoDB** — local install or [MongoDB Atlas](https://www.mongodb.com/atlas) (free tier available)
- **npm** or **yarn**

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/url-shortener-platform.git
cd url-shortener-platform

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Then edit .env with your actual values (see table below)

# 4. Start the development server
npm run dev
```

The server will start at `http://localhost:3000` with hot-reloading via nodemon.

### Available Scripts

| Script          | Command              | Description                       |
| --------------- | -------------------- | --------------------------------- |
| `npm start`     | `node src/server.js` | Start production server           |
| `npm run dev`   | `nodemon src/server.js` | Start dev server with auto-reload |

### Environment Variables

Create a `.env` file in the project root (use `.env.example` as a template):

| Variable        | Required | Default                   | Description                                     |
| --------------- | :------: | ------------------------- | ----------------------------------------------- |
| `PORT`          | No       | `3000`                    | Port the server listens on                      |
| `NODE_ENV`      | No       | `development`             | Environment mode (`development` / `production`) |
| `MONGODB_URI`   | **Yes**  | —                         | MongoDB connection string (local or Atlas)      |
| `JWT_SECRET`    | **Yes**  | —                         | Secret key for signing JWT tokens               |
| `JWT_EXPIRES_IN`| No       | `7d`                      | JWT token expiration duration                   |
| `BASE_URL`      | **Yes**  | `http://localhost:3000`   | Base URL used when generating short URLs        |

> **⚠️ Important:** Change `JWT_SECRET` to a strong, unique value in production. Never commit your `.env` file.

---

## 📖 API Documentation

### Base URL

```
http://localhost:3000
```

### Swagger UI (Interactive Docs)

```
http://localhost:3000/api-docs
```

Visit the Swagger UI in your browser to explore and test all endpoints interactively.

---

### 🔐 Authentication

All protected endpoints require a `Bearer` token in the `Authorization` header:

```
Authorization: Bearer <your_jwt_token>
```

---

### Endpoints Reference

#### 🏥 Health Check

| Method | Endpoint       | Auth | Description                |
| ------ | -------------- | :--: | -------------------------- |
| `GET`  | `/api/health`  | ❌   | Check if API is running    |

<details>
<summary><strong>Response Example</strong></summary>

```json
{
  "success": true,
  "message": "URL Shortener API is running",
  "timestamp": "2026-06-03T16:00:00.000Z"
}
```
</details>

---

#### 🔑 Auth — `/api/auth`

| Method | Endpoint             | Auth | Rate Limit       | Description               |
| ------ | -------------------- | :--: | ---------------- | ------------------------- |
| `POST` | `/api/auth/register` | ❌   | 10 req / 15 min  | Register a new user       |
| `POST` | `/api/auth/login`    | ❌   | 10 req / 15 min  | Login & receive JWT token |
| `GET`  | `/api/auth/me`       | ✅   | —                | Get current user profile  |

<details>
<summary><strong>Register — Request / Response</strong></summary>

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "664f1a2b3c...",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```
</details>

<details>
<summary><strong>Login — Request / Response</strong></summary>

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "664f1a2b3c...",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```
</details>

---

#### 🔗 URLs — `/api/urls`

| Method   | Endpoint                | Auth | Rate Limit       | Description                 |
| -------- | ----------------------- | :--: | ---------------- | --------------------------- |
| `POST`   | `/api/urls/shorten`     | ✅   | 30 req / 15 min  | Create a new short URL      |
| `GET`    | `/api/urls`             | ✅   | —                | List all user URLs (paginated) |
| `GET`    | `/api/urls/:id`         | ✅   | —                | Get a specific URL by ID    |
| `DELETE` | `/api/urls/:id`         | ✅   | —                | Delete a URL                |
| `GET`    | `/api/urls/:id/qrcode`  | ✅   | —                | Generate QR code for a URL  |

<details>
<summary><strong>Create Short URL — Request / Response</strong></summary>

**Request Body:**
```json
{
  "url": "https://example.com/very-long-url-that-needs-shortening",
  "customAlias": "my-link",
  "expiresAt": "2027-12-31T23:59:59Z",
  "password": "secret123"
}
```

> **Note:** `customAlias`, `expiresAt`, and `password` are all optional.

**Response (201):**
```json
{
  "success": true,
  "message": "Short URL created successfully",
  "data": {
    "id": "664f1a2b3c...",
    "originalUrl": "https://example.com/very-long-url-that-needs-shortening",
    "shortCode": "my-link",
    "shortUrl": "http://localhost:3000/my-link",
    "totalClicks": 0,
    "isActive": true,
    "expiresAt": "2027-12-31T23:59:59.000Z",
    "isPasswordProtected": true,
    "createdAt": "2026-06-03T16:00:00.000Z"
  }
}
```
</details>

---

#### 🔀 Redirection

| Method | Endpoint                   | Auth | Description                               |
| ------ | -------------------------- | :--: | ----------------------------------------- |
| `GET`  | `/:shortCode`              | ❌   | Redirect to original URL (tracks click)   |
| `POST` | `/:shortCode/verify`       | ❌   | Verify password for protected link        |

<details>
<summary><strong>Password Verification — Request</strong></summary>

**Request Body:**
```json
{
  "password": "secret123"
}
```

**Response (200):** Redirects to the original URL if the password is correct.
</details>

---

#### 📊 Analytics — `/api/analytics`

| Method | Endpoint                   | Auth | Description                              |
| ------ | -------------------------- | :--: | ---------------------------------------- |
| `GET`  | `/api/analytics/overview`  | ✅   | Aggregated analytics across all user URLs |
| `GET`  | `/api/analytics/:id`       | ✅   | Detailed analytics for a specific URL     |

<details>
<summary><strong>Overview Analytics — Response Example</strong></summary>

```json
{
  "success": true,
  "data": {
    "totalUrls": 25,
    "totalClicks": 1500,
    "uniqueVisitors": 980,
    "topReferrers": [
      { "_id": "google.com", "count": 320 },
      { "_id": "twitter.com", "count": 210 }
    ],
    "topBrowsers": [
      { "_id": "Chrome", "count": 650 },
      { "_id": "Firefox", "count": 280 }
    ],
    "topCountries": [
      { "_id": "US", "count": 540 },
      { "_id": "IN", "count": 310 }
    ]
  }
}
```
</details>

<details>
<summary><strong>URL-Specific Analytics — Response Example</strong></summary>

```json
{
  "success": true,
  "data": {
    "url": {
      "id": "664f1a2b3c...",
      "originalUrl": "https://example.com",
      "shortCode": "abc123",
      "totalClicks": 150
    },
    "analytics": {
      "totalClicks": 150,
      "uniqueVisitors": 120,
      "referrers": [{ "_id": "direct", "count": 80 }],
      "browsers": [{ "_id": "Chrome", "count": 95 }],
      "devices": [{ "_id": "desktop", "count": 110 }],
      "countries": [{ "_id": "US", "count": 75 }],
      "clicksOverTime": [
        { "_id": "2026-06-01", "count": 30 },
        { "_id": "2026-06-02", "count": 45 }
      ]
    }
  }
}
```
</details>

---

#### 📋 Dashboard — `/api/dashboard`

| Method | Endpoint          | Auth | Description                     |
| ------ | ----------------- | :--: | ------------------------------- |
| `GET`  | `/api/dashboard`  | ✅   | User dashboard summary          |

<details>
<summary><strong>Dashboard — Response Example</strong></summary>

```json
{
  "success": true,
  "data": {
    "totalUrls": 25,
    "totalClicks": 1500,
    "topPerformingUrls": [
      {
        "id": "664f1a2b3c...",
        "originalUrl": "https://example.com",
        "shortCode": "abc123",
        "totalClicks": 350
      }
    ],
    "recentActivity": [
      {
        "url": { "shortCode": "abc123", "originalUrl": "https://example.com" },
        "browser": "Chrome",
        "device": "desktop",
        "country": "US",
        "timestamp": "2026-06-03T15:30:00.000Z"
      }
    ]
  }
}
```
</details>

---

## 🗄️ Database Schema

The platform uses **3 MongoDB collections** managed by Mongoose:

### Users Collection

| Field       | Type       | Required | Description                           |
| ----------- | ---------- | :------: | ------------------------------------- |
| `name`      | `String`   | ✅       | User's display name (2–50 chars)      |
| `email`     | `String`   | ✅       | Unique email address (lowercase)      |
| `password`  | `String`   | ✅       | Bcrypt-hashed password (12 rounds)    |
| `createdAt` | `Date`     | auto     | Timestamp (Mongoose)                  |
| `updatedAt` | `Date`     | auto     | Timestamp (Mongoose)                  |

> **Note:** `password` field uses `select: false` — never returned in queries by default.

### URLs Collection

| Field         | Type         | Required | Default  | Description                         |
| ------------- | ------------ | :------: | -------- | ----------------------------------- |
| `originalUrl` | `String`     | ✅       | —        | The destination URL                 |
| `shortCode`   | `String`     | ✅       | —        | Unique short code (indexed)         |
| `customAlias` | `String`     | ❌       | `null`   | Optional custom alias               |
| `userId`      | `ObjectId`   | ✅       | —        | Reference to User (indexed)         |
| `isActive`    | `Boolean`    | ❌       | `true`   | Whether the link is active          |
| `totalClicks` | `Number`     | ❌       | `0`      | Denormalized click counter          |
| `expiresAt`   | `Date`       | ❌       | `null`   | Optional expiration date            |
| `password`    | `String`     | ❌       | `null`   | Optional password for protection    |
| `createdAt`   | `Date`       | auto     | —        | Timestamp (Mongoose)                |
| `updatedAt`   | `Date`       | auto     | —        | Timestamp (Mongoose)                |

**Indexes:** `shortCode` (unique), `userId + createdAt` (compound, descending)

### Clicks Collection

| Field       | Type       | Default     | Description                             |
| ----------- | ---------- | ----------- | --------------------------------------- |
| `urlId`     | `ObjectId` | —           | Reference to URL document (indexed)     |
| `ip`        | `String`   | `"unknown"` | Visitor's IP address                    |
| `referrer`  | `String`   | `"direct"`  | HTTP referrer                           |
| `browser`   | `String`   | `"unknown"` | Browser name (via ua-parser-js)         |
| `os`        | `String`   | `"unknown"` | Operating system                        |
| `device`    | `String`   | `"unknown"` | Device type (desktop/mobile/tablet)     |
| `country`   | `String`   | `"unknown"` | Country code (via geoip-lite)           |
| `city`      | `String`   | `"unknown"` | City name (via geoip-lite)              |
| `timestamp` | `Date`     | `Date.now`  | When the click occurred (indexed)       |

**Indexes:** `urlId` (single), `urlId + timestamp` (compound, descending)

---

## 🔒 Security

This platform implements multiple layers of security:

| Layer                       | Implementation                                    |
| --------------------------- | ------------------------------------------------- |
| **Authentication**          | JWT tokens on all protected routes                |
| **Password Hashing**        | bcryptjs with **12 salt rounds**                  |
| **Rate Limiting (Global)**  | 100 requests per 15 minutes                       |
| **Rate Limiting (Auth)**    | 10 requests per 15 minutes for login/register     |
| **Rate Limiting (URLs)**    | 30 URL creations per 15 minutes                   |
| **Input Validation**        | express-validator on all user inputs              |
| **HTTP Security Headers**   | Helmet.js (X-Frame-Options, CSP, HSTS, etc.)     |
| **CORS**                    | Enabled via `cors` middleware                     |
| **Body Size Limit**         | JSON body limited to **10kb**                     |
| **Password Field Hidden**   | `select: false` on User password field            |

---

## 🚢 Deployment

### Deploy to Render.com (Free Tier)

[Render](https://render.com/) offers free web services perfect for this project.

#### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/your-username/url-shortener-platform.git
git push -u origin main
```

#### Step 2: Create a MongoDB Atlas Cluster

1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas) and create a free M0 cluster
2. Create a database user with a strong password
3. Add `0.0.0.0/0` to the IP Access List (allows all IPs)
4. Copy the connection string

#### Step 3: Deploy on Render

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repo
4. Configure the service:

   | Setting            | Value                |
   | ------------------ | -------------------- |
   | **Name**           | `url-shortener-api`  |
   | **Runtime**        | `Node`               |
   | **Build Command**  | `npm install`        |
   | **Start Command**  | `npm start`          |
   | **Plan**           | `Free`               |

5. Add **Environment Variables**:

   | Key              | Value                                   |
   | ---------------- | --------------------------------------- |
   | `NODE_ENV`       | `production`                            |
   | `MONGODB_URI`    | `mongodb+srv://...` (your Atlas URI)    |
   | `JWT_SECRET`     | A strong random string                  |
   | `JWT_EXPIRES_IN` | `7d`                                    |
   | `BASE_URL`       | `https://url-shortener-api.onrender.com`|

6. Click **"Create Web Service"** and wait for the build to complete

#### Step 4: Verify

```bash
# Health check
curl https://url-shortener-api.onrender.com/api/health

# Swagger Docs
# Visit: https://url-shortener-api.onrender.com/api-docs
```

> **💡 Tip:** Render's free tier spins down after 15 minutes of inactivity. The first request after inactivity may take ~30 seconds to respond.

---

## 🎁 Bonus Features

### 1. 📱 QR Code Generation

Generate QR codes for any shortened URL via the API:

```bash
# Get QR code as base64 data URL
curl -H "Authorization: Bearer <token>" \
  http://localhost:3000/api/urls/<url-id>/qrcode

# Download QR code as PNG image
curl -H "Authorization: Bearer <token>" \
  http://localhost:3000/api/urls/<url-id>/qrcode?download=true \
  --output qrcode.png
```

### 2. ⏰ Link Expiration

Set an expiration date when creating a short URL. Expired links return a 410 (Gone) response:

```json
{
  "url": "https://example.com",
  "expiresAt": "2027-01-01T00:00:00Z"
}
```

### 3. 🔒 Password Protected Links

Add a password to restrict access. Visitors must verify the password before being redirected:

```json
{
  "url": "https://example.com/confidential",
  "password": "s3cur3p@ss"
}
```

When someone visits the short URL, they'll be prompted to verify via `POST /:shortCode/verify` with the password in the request body.

---

## 📄 License

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for details.

---

<div align="center">

**Built with ❤️ using Node.js, Express & MongoDB**

[⬆ Back to top](#-url-shortener--analytics-platform)

</div>
