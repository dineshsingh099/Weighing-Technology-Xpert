# WTX Server

Backend API for the WTX application, built with **FastAPI**, **SQLAlchemy** and **PostgreSQL**.

## Features

- User registration with duplicate email and phone detection
- User login with JWT access token (configurable expiry)
- Token check endpoint (`/user/is_auth`) that returns the logged-in user
- Secure password hashing with Argon2 (via `pwdlib`)
- Request validation and response filtering with Pydantic v2 (password hashes are never returned)
- Automatic table creation on startup
- Interactive API documentation (Swagger UI and ReDoc)

## Tech Stack

| Layer            | Technology                    |
| ---------------- | ----------------------------- |
| Framework        | FastAPI                       |
| Server           | Uvicorn                       |
| ORM              | SQLAlchemy 2.x                |
| Database         | PostgreSQL (`psycopg` driver) |
| Validation       | Pydantic v2                   |
| Password hashing | pwdlib (Argon2)               |
| Authentication   | JWT (PyJWT)                   |
| Configuration    | python-dotenv                 |

## Project Structure

```
server/
├── .env                    # Environment variables (not committed)
├── .env.example            # Sample environment file
├── .gitignore
├── requirements.txt
├── server.py               # Application entry point
└── src/
    ├── main.py             # FastAPI app, router registration, table creation
    ├── config/
    │   └── settings.py     # Loads configuration from .env
    ├── db/
    │   └── connection.py   # Engine, session factory, Base, get_db dependency
    ├── models/
    │   └── userModel.py    # SQLAlchemy models
    ├── schemas/
    │   └── userSchema.py   # Pydantic request/response schemas
    ├── controllers/
    │   └── userController.py   # Business logic
    ├── middlewares/
    │   └── auth.py         # is_authenticated dependency that protects routes
    └── routes/
        └── userRoutes.py   # API endpoints
```

The code follows a layered design: **routes** handle HTTP, **controllers** hold business logic, **models** map to database tables, and **schemas** define the shape of incoming and outgoing data.

## Prerequisites

- Python 3.11 or newer
- PostgreSQL 13 or newer, with an empty database created for this project

## Getting Started

### 1. Create and activate a virtual environment

Windows (PowerShell):

```powershell
cd server
python -m venv .venv
.venv\Scripts\Activate.ps1
```

macOS / Linux:

```bash
cd server
python3 -m venv .venv
source .venv/bin/activate
```

### 2. Install dependencies

```bash
pip install -r requirements.txt
```

### 3. Configure environment variables

Create a `.env` file inside the `server/` folder:

```env
HOST=127.0.0.1
PORT=5001
DB_URL=postgresql+psycopg://USER:PASSWORD@localhost:5432/DB_NAME
SECRET_KEY=your_long_random_secret_key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
CORS_ORIGINS=http://localhost:5173,http://localhost:3000
```

| Variable | Description                  | Default     |
| -------- | ---------------------------- | ----------- |
| `HOST`   | Host the server binds to     | `127.0.0.1` |
| `PORT`   | Port the server listens on   | `5001`      |
| `DB_URL` | PostgreSQL connection string | none (required) |
| `SECRET_KEY` | Secret used to sign JWT tokens (use 32+ random characters) | none (required) |
| `ALGORITHM` | JWT signing algorithm | `HS256` |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | Token lifetime in minutes | `30` |
| `CORS_ORIGINS` | Comma-separated frontend origins allowed to call the API | `http://localhost:5173,http://localhost:3000` |

If your password contains special characters (such as `@`), URL-encode them.

### 4. Run the server

From the `server/` folder:

```bash
python server.py
```

The server starts with auto-reload enabled. Tables are created automatically on startup.

## API Documentation

Once the server is running:

- Swagger UI: `http://127.0.0.1:5001/docs`
- ReDoc: `http://127.0.0.1:5001/redoc`

## API Reference

### Health check

`GET /`

```json
{ "Hello": "World" }
```

### Register a user

`POST /user/register`

**Request body**

```json
{
  "name": "Rahul Sharma",
  "company_name": "WTX Pvt Ltd",
  "email": "rahul@example.com",
  "phone": "9876543210",
  "password": "Test@1234"
}
```

**Success response: `201 Created`**

```json
{
  "id": 1,
  "name": "Rahul Sharma",
  "company_name": "WTX Pvt Ltd",
  "email": "rahul@example.com",
  "phone": "9876543210"
}
```

**Error responses**

| Status | Meaning                          | Example body                                   |
| ------ | -------------------------------- | ---------------------------------------------- |
| `409`  | Email already registered         | `{"detail": "User already exists"}`            |
| `409`  | Phone number already registered  | `{"detail": "Phone number already exists"}`    |
| `422`  | Missing or invalid request field | Validation details listed by FastAPI           |

**Example with curl**

```bash
curl -X POST http://127.0.0.1:5001/user/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Rahul Sharma","company_name":"WTX Pvt Ltd","email":"rahul@example.com","phone":"9876543210","password":"Test@1234"}'
```

### Login

`POST /user/login`

**Request body**

```json
{
  "email": "rahul@example.com",
  "password": "Test@1234"
}
```

**Success response: `200 OK`**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

The token is a JWT signed with `SECRET_KEY`. Its payload contains the user id (`_id`) and an expiry time (`exp`), set by `ACCESS_TOKEN_EXPIRE_MINUTES`.

**Error responses**

| Status | Meaning                          | Example body                                   |
| ------ | -------------------------------- | ---------------------------------------------- |
| `404`  | No user with this email          | `{"detail": "User not found"}`                 |
| `401`  | Password does not match          | `{"detail": "Incorrect password"}`             |
| `422`  | Missing or invalid request field | Validation details listed by FastAPI           |

**Example with curl**

```bash
curl -X POST http://127.0.0.1:5001/user/login \
  -H "Content-Type: application/json" \
  -d '{"email":"rahul@example.com","password":"Test@1234"}'
```

### Check authentication

`GET /user/is_auth`

Verifies the JWT token and returns the logged-in user. Send the token received from login in the `Authorization` header.

**Request header**

```
Authorization: Bearer <token>
```

**Success response: `200 OK`**

```json
{
  "id": 1,
  "name": "Rahul Sharma",
  "company_name": "WTX Pvt Ltd",
  "email": "rahul@example.com",
  "phone": "9876543210"
}
```

**Error responses**

| Status | Meaning                                                        | Example body                                |
| ------ | -------------------------------------------------------------- | ------------------------------------------- |
| `401`  | `Authorization` header is missing                              | `{"detail": "you are unauthorized"}`        |
| `401`  | Token is invalid or expired, or the user no longer exists      | `{"detail": "unauthorized"}`                |

**Example with curl**

```bash
curl http://127.0.0.1:5001/user/is_auth \
  -H "Authorization: Bearer <token>"
```

## Database

The `users` table is created automatically with the following columns:

| Column            | Type    | Constraints                |
| ----------------- | ------- | -------------------------- |
| `id`              | Integer | Primary key, indexed       |
| `name`            | String  | Not null                   |
| `company_name`    | String  | Not null                   |
| `email`           | String  | Unique, indexed, not null  |
| `phone`           | String  | Unique, indexed, not null  |
| `hashed_password` | String  | Not null                   |

To inspect the data, use pgAdmin, or `psql`:

```sql
SELECT id, name, email FROM users;
```

> `create_all` only creates missing tables. If you change an existing model, the table is not updated automatically. For production use, adopt a migration tool such as Alembic.

## Troubleshooting

| Problem                                         | Cause and fix                                                                                               |
| ----------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `ModuleNotFoundError: No module named 'src'`    | Run the server from the `server/` folder, not from inside `src/`.                                           |
| `ModuleNotFoundError: No module named 'routes'` | An import is missing the `src.` prefix. All internal imports must start with `src.`.                        |
| `relation "users" does not exist`               | The model was not imported before `create_all`. Confirm `src/main.py` imports `src.models.userModel`.       |
| `404 Not Found` on a route                      | Check the URL. The correct paths are `/user/register`, `/user/login` and `/user/is_auth` (singular).       |
| Hashing error on register                       | Install the Argon2 extra: `pip install "pwdlib[argon2]"`.                                                   |
| `TypeError` reading `DB_URL`                    | The `.env` file is missing or not located in `server/`.                                                     |
| `401 Incorrect password` on login               | The password does not match the one used at registration.                                                   |
| `401 unauthorized` on `/user/is_auth`           | Send the header as `Authorization: Bearer <token>`. The token may be expired, so log in again.              |

## Security Notes

- Never commit the `.env` file. It is listed in `.gitignore`.
- Passwords are stored only as Argon2 hashes.
- Protect any route by adding `user: UserModel = Depends(is_authenticated)` from `src.middlewares.auth`.
- Keep `SECRET_KEY` private and long (32+ random characters). Anyone who knows it can forge login tokens.
- API responses use dedicated response schemas, so sensitive fields are excluded.

## Roadmap

- User listing and profile endpoints
- Database migrations with Alembic
- Automated tests with pytest