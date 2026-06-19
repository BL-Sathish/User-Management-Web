# User-Management-Web

# User Management System

A full-stack CRUD application for managing users with search and pagination — built with **React** (frontend), **Laravel** (backend API), and **MySQL** (database).

---

## Features

- Create, read, update, and delete users
- Each user can have multiple addresses (home, office, etc.)
- Search users by name (live search)
- Paginated user listing
- Form validation on both frontend and backend
- Database migrations (version-controlled schema)
- Soft deletes (deleted users aren't permanently removed)
- Automated API tests (PHPUnit / Feature tests)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite), Axios |
| Backend | Laravel (PHP) — REST API |
| Database | MySQL |
| Testing | PHPUnit (Laravel Feature tests) |

---

## Prerequisites

Install these on your machine before starting:

| Tool | Minimum version | Check with | Download |
|---|---|---|---|
| PHP | 8.1+ | `php -v` | https://www.php.net/downloads |
| Composer | latest | `composer -V` | https://getcomposer.org/download/ |
| Node.js | 18+ | `node -v` | https://nodejs.org |
| MySQL | 8+ | `mysql -V` | https://dev.mysql.com/downloads/installer/ |

> Tip: On Windows, tools like **Laragon** or **XAMPP** bundle PHP + MySQL + Composer together.

---

## Project Structure

```
user-management-system/
├── backend-app/              # Laravel API (you create this with Composer)
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/Api/UserController.php   # CRUD logic
│   │   │   ├── Requests/StoreUserRequest.php         # create validation
│   │   │   ├── Requests/UpdateUserRequest.php        # update validation
│   │   │   └── Resources/UserResource.php            # API response shape
│   │   └── Models/
│   │       ├── User.php
│   │       └── Address.php
│   ├── database/
│   │   ├── migrations/       # table schema definitions
│   │   ├── factories/        # fake data generators (for tests/seeding)
│   │   └── seeders/UserSeeder.php
│   ├── routes/api.php        # API endpoint definitions
│   └── tests/Feature/UserApiTest.php
│
└── frontend/                 # React app
    ├── src/
    │   ├── api/client.js          # axios API calls
    │   ├── components/
    │   │   ├── UserTable.jsx
    │   │   ├── UserModal.jsx      # create/edit form
    │   │   ├── ConfirmDialog.jsx  # delete confirmation
    │   │   └── Pagination.jsx
    │   └── App.jsx
    └── package.json
```

---

## Setup Instructions

### 1. Backend (Laravel)

```bash
# Create a fresh Laravel project
composer create-project laravel/laravel backend-app
cd backend-app
```

Copy the backend files from this repo into `backend-app/`, matching the same folder paths (see **Project Structure** above) — overwrite `routes/api.php` with the one provided.

**Create the database:**
```sql
CREATE DATABASE user_management;
```

**Configure `.env`:**
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=user_management
DB_USERNAME=root
DB_PASSWORD=your_mysql_password
```

**Register the API routes** — open `bootstrap/app.php` and make sure `withRouting()` includes:
```php
->withRouting(
    web: __DIR__.'/../routes/web.php',
    api: __DIR__.'/../routes/api.php',
    commands: __DIR__.'/../routes/console.php',
    health: '/up',
)
```

**Enable CORS** (so the React app on a different port can call this API) — in `config/cors.php`:
```php
'paths' => ['api/*'],
'allowed_origins' => ['http://localhost:5173'],
```

**Generate app key, run migrations, seed sample data:**
```bash
php artisan key:generate
php artisan migrate
php artisan db:seed --class=UserSeeder
```

**Start the API server:**
```bash
php artisan serve
```
API now runs at `http://localhost:8000`

---

### 2. Frontend (React)

```bash
cd frontend
npm install
npm run dev
```
App runs at `http://localhost:5173`

If your backend runs on a different host/port, update `API_BASE_URL` in `frontend/src/api/client.js`.

---

## API Reference

Base URL: `http://localhost:8000/api`

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/users` | List users — supports `?search=name&page=1&per_page=10` |
| `POST` | `/users` | Create a user |
| `GET` | `/users/{id}` | Get a single user |
| `PUT` | `/users/{id}` | Update a user |
| `DELETE` | `/users/{id}` | Delete a user (soft delete) |

**Example response (`GET /users`):**
```json
{
  "status_code": 200,
  "message": "Users list",
  "data": {
    "data": [
      {
        "id": 1,
        "user_name": "Home Page",
        "mobile": "9345345352",
        "dob": "1990-01-14",
        "gender": "Male",
        "addresses": [
          {
            "address_type": "home",
            "door_street": "1st Main Rd, Rajiv Nagar",
            "landmark": "Zxy building",
            "city": "Chennai",
            "state": "Tamil Nadu",
            "country": "India",
            "primary": true
          }
        ]
      }
    ],
    "current_page": 1,
    "last_page": 4,
    "per_page": 10,
    "total": 35
  }
}
```

---

## Running Tests

```bash
cd backend-app
php artisan test
```

Covers: pagination, search by name, create with nested addresses, validation errors, show, update, delete, and unique-mobile validation.

---

## Troubleshooting

| Problem | Likely cause | Fix |
|---|---|---|
| `404 Not Found` on `/api/users` | API routes not registered | Add `api:` line in `bootstrap/app.php` (see step 1) |
| `Class ... not found` | File copied to wrong path, or stale autoload | Check file path matches exactly; run `composer dump-autoload` |
| `require routes/web.php failed` | `routes/web.php` missing | Recreate it with a basic `Route::get('/', ...)` |
| CORS error in browser console | `config/cors.php` not configured | Set `allowed_origins` to your frontend URL |
| `500` — `Unknown column 'deleted_at'` | Table created before `softDeletes()` was added to migration | Run `php artisan migrate:fresh` to recreate tables |
| `could not find driver` | MySQL PHP extension disabled | Enable `pdo_mysql` in `php.ini` |
| Frontend shows "Couldn't reach the API" | Backend not running, or wrong URL | Confirm `php artisan serve` is running; check `API_BASE_URL` in `client.js` |

---

## How a Request Flows Through the App

```
Browser (React, localhost:5173)
   │  user types in search box / clicks Add User
   ▼
axios request → http://localhost:8000/api/users
   ▼
Laravel routes/api.php  →  matches the URL to a Controller method
   ▼
UserController (validates via Form Request, queries via Eloquent Model)
   ▼
MySQL database (user_management)
   ▼
UserResource formats the response → JSON sent back
   ▼
React updates the table on screen
```
