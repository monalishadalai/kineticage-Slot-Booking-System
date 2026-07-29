# KineticAge Slot Booking System

A full-stack **MERN** (MongoDB, Express.js, React.js, Node.js) application for booking senior wellness and mobility services — physiotherapy, senior yoga, mobility assessments, home care consultations, nutrition counseling, and mental wellness sessions.

Slots are always shown for a **rolling 3-day window**, and every booking is created inside a **MongoDB transaction** to guarantee no slot can ever be double-booked.

---

## 1. Tech Stack

**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, bcrypt, express-validator
**Frontend:** React (Vite), React Router DOM, Axios, Tailwind CSS, react-hot-toast, lucide-react

## 2. Project Structure

```
kineticage/
├── backend/
│   ├── config/          # DB connection
│   ├── controllers/     # Route handler logic
│   ├── middleware/      # auth, admin, validation, error handling
│   ├── models/          # User, Service, Slot, Booking
│   ├── routes/          # Express routers
│   ├── utils/           # JWT signing, slot generation
│   ├── seed/            # Sample data seeder
│   └── server.js
└── frontend/
    └── src/
        ├── components/  # Reusable UI (Navbar, Footer, SlotPicker, ...)
        ├── pages/        # Route-level pages
        ├── layouts/      # MainLayout, DashboardLayout, AdminLayout
        ├── hooks/        # useAuth, useDarkMode
        ├── services/     # Axios API wrappers
        ├── context/      # AuthContext
        ├── App.jsx
        └── main.jsx
```

## 3. Prerequisites

- Node.js 18+
- A MongoDB **replica set** (required for transactions). The easiest options:
  - [MongoDB Atlas](https://www.mongodb.com/atlas) free tier — replica set enabled by default. **Recommended.**
  - Local MongoDB started as a single-node replica set: `mongod --replSet rs0` then run `rs.initiate()` once in the mongo shell.

## 4. Installation

### Backend

```bash
cd backend
npm install
cp .env.example .env
# edit .env and set MONGO_URI and JWT_SECRET
npm run seed   # populates admin user, sample customer, services & slots
npm run dev    # starts on http://localhost:5000
```

### Frontend

```bash
cd frontend
npm install
npm run dev    # starts on http://localhost:5173
```

The Vite dev server proxies `/api` requests to `http://localhost:5000`, so no extra frontend env config is required for local development.

### Sample seeded accounts

| Role     | Email                     | Password      |
|----------|----------------------------|---------------|
| Admin    | admin@kineticage.com       | Admin@123     |
| Customer | customer@kineticage.com    | Customer@123  |

## 5. Environment Variables (`backend/.env`)

```
MONGO_URI=mongodb://127.0.0.1:27017/kineticage
JWT_SECRET=change_this_to_a_long_random_secret_string
JWT_EXPIRES_IN=7d
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

## 6. Database Collections

| Collection | Key Fields |
|---|---|
| **User** | name, email, password (hashed), phone, role (`customer`/`admin`) |
| **Service** | serviceName, description, duration, price, category, isActive |
| **Slot** | serviceId, date (`YYYY-MM-DD`), time (`HH:mm`), isBooked |
| **Booking** | userId, serviceId, slotId, paymentMethod, paymentStatus, amount, bookingStatus, bookingDate |

## 7. REST API Reference

Base URL: `http://localhost:5000/api`

### Authentication

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/auth/register` | Public | Register a new customer account |
| POST | `/auth/login` | Public | Log in, returns JWT + user |
| GET | `/auth/profile` | Private | Get logged-in user's profile |
| PUT | `/auth/profile` | Private | Update name / phone |

**Register body:** `{ name, email, password, phone }`
**Login body:** `{ email, password }`

### Services

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/services?search=&category=&all=` | Public | List active services (admins can pass `all=true`) |
| GET | `/services/:id` | Public | Get one service |
| POST | `/services` | Admin | Create service (auto-generates 3 days of slots) |
| PUT | `/services/:id` | Admin | Update service |
| DELETE | `/services/:id` | Admin | Delete service |

**Create/Update body:** `{ serviceName, description, duration, price, category }`

### Slots

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/slots?serviceId=` | Public | Slots for a service, grouped by the next 3 days |
| GET | `/slots/all?serviceId=&date=` | Admin | Full slot list (management view) |
| POST | `/slots` | Admin | Manually add a slot |
| DELETE | `/slots/:id` | Admin | Delete an unbooked slot |

### Bookings

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/bookings` | Customer | Create a booking (transaction-safe) |
| GET | `/bookings/my` | Customer | Get logged-in user's bookings (`upcoming` / `history`) |
| GET | `/bookings` | Admin | All bookings |
| PUT | `/bookings/:id/cancel` | Owner/Admin | Cancel a booking, releases the slot |
| PUT | `/bookings/:id/reschedule` | Owner/Admin | Move a booking to a new slot |

**Create body:** `{ serviceId, slotId, paymentMethod: "prepaid" | "cod" }`
**Reschedule body:** `{ newSlotId }`

### Admin

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/admin/dashboard` | Admin | Total users, bookings, today's bookings, revenue, breakdown |
| GET | `/admin/users` | Admin | List all users |
| PUT | `/admin/users/:id/toggle-status` | Admin | Activate / deactivate a customer |

All protected routes require header: `Authorization: Bearer <token>`

## 8. ACID-Compliant Booking Flow

Booking, cancellation, and rescheduling all run inside a `mongoose.startSession().withTransaction()` block:

1. **Atomicity** — the slot lock and the booking document are created together; if either step fails, both are rolled back.
2. **Consistency** — a slot is claimed with `findOneAndUpdate({ _id, isBooked: false }, { isBooked: true })`, so it can only move from open → booked once.
3. **Isolation** — concurrent booking requests for the same slot race on that conditional update; only one can succeed, the other receives a `409 Conflict`.
4. **Durability** — once the transaction commits, MongoDB persists the write with the configured write concern.

> Note: MongoDB transactions require a replica set. A standalone `mongod` instance will throw an error on `startSession().withTransaction()` — use Atlas or a local replica set as described in Prerequisites.

## 9. Features Implemented

- JWT auth with bcrypt password hashing, protected routes, role-based access (customer/admin)
- Services CRUD (admin), search & category filter (public)
- 3-day rolling slot generation, booked-slot disabling, double-booking prevention
- Prepaid (simulated) and Cash on Delivery payment methods
- Customer dashboard: upcoming bookings, booking history, cancel, reschedule, profile
- Admin dashboard: total users, total bookings, today's bookings, revenue, services/slots/users/bookings management
- Toast notifications, confirmation modals, loading spinners, dark mode, responsive Tailwind UI
- express-validator input validation on all mutating routes, centralized error handling

## 10. Notes & Optional Extensions

Email confirmations and booking reminders were listed as optional in the brief and are not wired up in this build — the `paymentStatus`/`bookingStatus` fields and a `Booking` document per confirmed slot give you everything needed to hook in a mail provider (e.g. Nodemailer + a cron job) later without changing the data model.
