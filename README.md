# Drivo Frontend

> React SPA for the Drivo car rental platform.  
> Vite · React Router · Axios interceptors · Context API · react-hot-toast

---

## Architecture

```
drivo-frontend/
└── src/
    ├── pages/          # Route-level components (one file per page)
    │   ├── admin/      # Admin-only pages (Dashboard, Users, Cars, Bookings)
    │   ├── Login.jsx
    │   ├── Register.jsx
    │   ├── ForgotPassword.jsx
    │   ├── ResetPassword.jsx
    │   ├── Dashboard.jsx
    │   ├── Profile.jsx
    │   ├── CarsList.jsx
    │   ├── CarDetails.jsx
    │   ├── MyBookings.jsx
    │   ├── AddCar.jsx
    │   ├── EditCar.jsx
    │   ├── MyCars.jsx
    │   └── RenterBookings.jsx
    ├── components/
    │   └── layout/     # Navbar, Footer, Layout, ProtectedRoute
    ├── services/
    │   ├── api.js      # Axios instance + request/response interceptors
    │   └── index.js    # Service functions (authService, carService, bookingService, etc.)
    ├── hooks/
    │   ├── useFetch.js # Generic data-fetching hook (loading / error / refetch)
    │   └── useAuth.js  # Re-export of useAuth from context
    ├── context/
    │   └── AuthContext.jsx  # Auth state, login/logout/register, CSRF token
    ├── utils/
    │   └── formatters.js    # formatDate, formatPrice, getStatusMeta, daysBetween
    ├── App.jsx         # Router + protected routes
    └── main.jsx        # Entry point
```

---

## Key Features

| Feature             | Implementation                                                           |
| ------------------- | ------------------------------------------------------------------------ |
| Authentication      | Cookie-based JWT — no localStorage                                       |
| CSRF protection     | Token fetched on mount, attached to every mutating request               |
| Interceptors        | `api.js` — auto-refreshes CSRF on 403, redirects to /login on 401        |
| Protected routes    | `ProtectedRoute` component with role enforcement                         |
| Toast notifications | `react-hot-toast` on all success/error actions                           |
| Loading states      | Per-page loading flags, disabled buttons during requests                 |
| Form validation     | Client-side checks before submit (email format, password strength, etc.) |
| Role-based UI       | Navbar links, routes, and actions conditioned on `user.role`             |

---

## Pages

| Page            | Route                       | Access        |
| --------------- | --------------------------- | ------------- |
| Home            | `/`                         | Public        |
| Login           | `/login`                    | Public        |
| Register        | `/register`                 | Public        |
| Forgot Password | `/forgot-password`          | Public        |
| Reset Password  | `/reset-password?token=...` | Public        |
| Browse Cars     | `/cars`                     | Public        |
| Car Details     | `/cars/:id`                 | Public        |
| Dashboard       | `/dashboard`                | Authenticated |
| Profile         | `/profile`                  | Authenticated |
| My Bookings     | `/my-bookings`              | USER          |
| Add Car         | `/add-car`                  | RENTER        |
| My Cars         | `/my-cars`                  | RENTER        |
| Edit Car        | `/edit-car/:id`             | RENTER        |
| Renter Bookings | `/renter-bookings`          | RENTER        |
| Admin Dashboard | `/admin`                    | ADMIN         |
| Admin Users     | `/admin/users`              | ADMIN         |
| Admin Cars      | `/admin/cars`               | ADMIN         |
| Admin Bookings  | `/admin/bookings`           | ADMIN         |

---

## Setup

```bash
# 1. Clone
git clone https://github.com/your-org/drivo-frontend.git
cd drivo-frontend

# 2. Install
npm install

# 3. Configure
cp .env.example .env
# Set VITE_API_URL to your backend URL

# 4. Run
npm run dev
```

---

## Deployment (Vercel)

1. Push to `main` branch
2. Import repo to [Vercel](https://vercel.com)
3. Set **Framework:** Vite
4. Add environment variable:
   - `VITE_API_URL` = your Render backend URL (e.g. `https://drivo-api.onrender.com/api/v1`)
5. Deploy

---

## Environment Variables

| Variable       | Description                                   |
| -------------- | --------------------------------------------- |
| `VITE_API_URL` | Backend API base URL (without trailing slash) |

---

## Git Flow

```
main ← dev ← feature/frontend-auth
                ← feature/frontend-ui
```

Commit convention: `feat:`, `fix:`, `refactor:`, `chore:`
