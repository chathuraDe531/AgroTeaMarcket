# AgroTea Market Backend API 🍃

RESTful API backend for the **AgroTea Market** mobile application, built with **Node.js**, **Express.js**, and **MongoDB** (with Mongoose).

---

## 🚀 Features

- **Authentication & Authorization**:
  - JWT (JSON Web Token) authentication
  - Password hashing with `bcryptjs`
  - Flexible login using **Email** OR **Mobile Phone Number** (matches mobile UI)
  - Role-based authorization (`farmer`, `agent`, `admin`)
- **Dashboard & Supply Analytics**:
  - Aggregated home dashboard metrics (`/api/dashboard/summary`)
  - Monthly and 12-month yearly tea leaf weight and earnings summaries for charting (`/api/collections/analytics/yearly`)
  - Detailed single-month income and deduction breakdowns (`/api/collections/month/:monthId`)
- **Tea Trade & Sell Requests**:
  - Farmers can create sell requests with GPS coordinates, locations, and notes (`/api/sell-requests`)
  - Collection agents and admins can view and update request statuses (`pending`, `contacted`, `accepted`, `collected`)
- **Agents & Collection Places**:
  - Places directory with active agent counts (`/api/places`)
  - Agent profiles with ratings, collection stats, and badges (`/api/agents`)
- **Market Rates**:
  - Live tea market rate per 1 Kg (`/api/rates/current`)
  - Historical rates tracking (`/api/rates/history`)
- **Payments & Cards**:
  - Bank card management (add card, set default, remove) (`/api/payments/cards`)
  - Withdrawal requests & transaction history (`/api/payments/transactions`)
- **Chaya AI Assistant**:
  - Context-aware tea farming assistant handling leaf quality, pest/disease control, pruning, fertilizing, and rate questions (`/api/chaya/chat`)

---

## 📁 Directory Structure

```
backend/
├── config/
│   └── db.js                 # MongoDB connection logic
├── controllers/
│   ├── agentController.js     # Places and agents logic
│   ├── authController.js      # Register, login, profile, password
│   ├── chayaController.js     # Chaya AI chat assistant
│   ├── collectionController.js# Daily/monthly collections & analytics
│   ├── dashboardController.js # Home dashboard summary
│   ├── paymentController.js   # Bank cards, withdrawals, transactions
│   ├── rateController.js      # Tea market pricing
│   └── sellRequestController.js# Sell tea to agent requests
├── middleware/
│   ├── auth.js                # JWT verification & role authorization
│   ├── errorMiddleware.js     # 404 and global error handler
│   └── validate.js            # Input validation middleware
├── models/
│   ├── Agent.js               # Collection agents
│   ├── BankCard.js            # User payment cards
│   ├── ChayaMessage.js        # Assistant conversation history
│   ├── Collection.js          # Tea supply deliveries
│   ├── Place.js               # Regions & collection centers
│   ├── Rate.js                # Market rates
│   ├── SellRequest.js         # Tea sell orders
│   ├── Transaction.js         # Financial transactions
│   └── User.js                # User accounts & auth
├── routes/
│   ├── agentRoutes.js
│   ├── authRoutes.js
│   ├── chayaRoutes.js
│   ├── collectionRoutes.js
│   ├── dashboardRoutes.js
│   ├── paymentRoutes.js
│   ├── placeRoutes.js
│   ├── rateRoutes.js
│   └── sellRequestRoutes.js
├── seeds/
│   └── seed.js                # Database seeder with realistic tea data
├── .env                       # Environment variables (local)
├── .env.example               # Environment variables template
├── .gitignore
├── package.json
└── server.js                  # Entry point
```

---

## 🛠️ Quick Start

### 1. Prerequisites
- Node.js (v18+)
- MongoDB running locally (`mongodb://127.0.0.1:27017`) or a MongoDB Atlas URI

### 2. Configure Environment (`.env`)
A `.env` file is already created. You can customize the settings:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/agroteamarket
JWT_SECRET=agrotea_super_secret_jwt_key_2026_change_in_production
JWT_EXPIRES_IN=30d
```

> **For MongoDB Atlas**: Change `MONGO_URI` to your Atlas connection string:
> `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/agroteamarket?retryWrites=true&w=majority`

### 3. Seed the Database
Populate places (Deniyaya, Neluwa, etc.), agents, initial tea rates, demo farmer user, 12 months of collections, and transactions:
```bash
npm run seed
```

### 4. Start the Server
- Development (auto-reload with nodemon):
  ```bash
  npm run dev
  ```
- Production:
  ```bash
  npm start
  ```

Server will run on: `http://localhost:5000`

---

## 🔑 Demo Accounts (After Seeding)

| Role | Email | Mobile | Password |
|---|---|---|---|
| **Farmer** | `farmer@agrotea.com` | `+94771234567` | `Farmer@123` |
| **Admin** | `admin@agrotea.com` | `+94770000000` | `Admin@123` |

---

## 📚 API Endpoints Overview

### 1. Authentication (`/api/auth`)
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/api/auth/signup` | Register new user | No |
| `POST` | `/api/auth/login` | Login with Email or Mobile + Password | No |
| `GET` | `/api/auth/me` | Get current logged in user | Bearer Token |
| `PUT` | `/api/auth/profile` | Update profile information | Bearer Token |
| `PUT` | `/api/auth/change-password` | Change user password | Bearer Token |
| `POST` | `/api/auth/forgot-password` | Request password reset | No |

### 2. Dashboard (`/api/dashboard`)
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/api/dashboard/summary?month=9&year=2026` | Get weight, gross, deductions, net | Bearer Token |

### 3. Places & Agents (`/api/places`, `/api/agents`)
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/api/places` | List places with agent count | No |
| `GET` | `/api/agents` | List agents (filter `?placeId=...&search=...`) | No |
| `GET` | `/api/agents/:id` | Get agent details | No |
| `POST` | `/api/agents` | Create agent | Admin |

### 4. Supply & Collections (`/api/collections`)
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/api/collections` | List deliveries for logged in farmer | Bearer Token |
| `POST` | `/api/collections` | Record new tea collection | Bearer Token |
| `GET` | `/api/collections/analytics/yearly?year=2026` | 12-Month analytics for charts | Bearer Token |
| `GET` | `/api/collections/month/:monthId?year=2026` | Full monthly breakdown | Bearer Token |

### 5. Sell Requests (`/api/sell-requests`)
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/api/sell-requests` | Submit tea sell request | Bearer Token |
| `GET` | `/api/sell-requests/my` | Farmer's submitted requests | Bearer Token |
| `GET` | `/api/sell-requests` | View all sell requests | Agent / Admin |
| `PATCH` | `/api/sell-requests/:id/status` | Update status | Bearer Token |

### 6. Market Rates (`/api/rates`)
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/api/rates/current` | Active tea rate per 1 Kg | No |
| `GET` | `/api/rates/history` | Rate change history | No |
| `POST` | `/api/rates` | Set new market rate | Admin / Agent |

### 7. Payments & Transactions (`/api/payments`)
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/api/payments/overview` | Balance & financial stats | Bearer Token |
| `GET` | `/api/payments/cards` | Saved bank cards | Bearer Token |
| `POST` | `/api/payments/cards` | Add new bank card | Bearer Token |
| `DELETE`| `/api/payments/cards/:id` | Delete card | Bearer Token |
| `PATCH` | `/api/payments/cards/:id/default`| Set card as default | Bearer Token |
| `GET` | `/api/payments/transactions`| Transaction history | Bearer Token |
| `POST` | `/api/payments/withdraw` | Request withdrawal | Bearer Token |

### 8. Chaya AI Assistant (`/api/chaya`)
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/api/chaya/chat` | Send question to Chaya | Bearer Token |
| `GET` | `/api/chaya/history` | Chat message history | Bearer Token |
| `DELETE`| `/api/chaya/history` | Clear chat logs | Bearer Token |

---

## 📱 Connecting from Mobile App (Expo / React Native)
When running the Expo mobile app on a physical device or emulator, replace `localhost` with your machine's local network IP (e.g. `http://192.168.1.100:5000/api`).
