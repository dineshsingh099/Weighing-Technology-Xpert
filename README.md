# Dharm Kanta (Weighbridge) Software

A weighbridge management system for recording vehicle weighments, saving slips and keeping a daily record.

## Project Folder Layout

```
project/
├── README.md        This file (project overview)
├── server/          Backend (FastAPI + PostgreSQL)
└── client/          Frontend (to be added)
```

Each folder has its own details. See `server/README.md` for the full backend guide.

## What the Software Does

- First weighing (GROSS) when the vehicle arrives, saved as a pending slip with an RST number
- Second weighing (TARE) when the vehicle returns
- Net weight is calculated automatically: NET = GROSS - TARE
- Search slips by vehicle number, RST number, party name or date
- Print slip or save it as PDF
- Slip history for completed weighments

## User Roles

| Role | What they can do |
| --- | --- |
| Admin | Manages the whole platform, can reset any password |
| Owner | Registers a company, adds operators, resets operator passwords |
| Operator | Does daily weighing work. Must change the temporary password on first login |

## Quick Start (Backend)

1. Open the `server/` folder.
2. Create a virtual environment and install dependencies:

   ```
   python -m venv .venv
   .venv\Scripts\activate
   pip install -r requirements.txt
   ```

3. Copy `.env.example` to `.env` and fill in your values.
4. Start the server:

   ```
   python server.py
   ```

5. Open `http://127.0.0.1:5001/docs` to see and test all APIs.

## Tech Stack

| Part | Technology |
| --- | --- |
| Backend | Python, FastAPI |
| Database | PostgreSQL, SQLAlchemy |
| Authentication | JWT, Argon2 password hashing |
| Frontend | To be decided |

## Important Notes

- Never commit the `.env` file. It contains the database password and secret key.
- Set `DEBUG=False` before using the software in real work.
- Keep a regular backup of the database.