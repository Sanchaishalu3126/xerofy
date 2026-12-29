# XEROFY Backend

The FastAPI backend uses SQLite and persistent database tables for customer accounts, profiles, contact messages, analytics events, and admin reporting.

## Run

```powershell
py -m pip install -r requirements.txt
Copy-Item .env.example .env
py -m uvicorn app.main:app --reload
```

Open `http://127.0.0.1:8000/` for the app and `http://127.0.0.1:8000/admin` for the admin dashboard.

The SQLite file is `xerofy.db`. The demo customer is `9123456780 / demo123`. Admin credentials come from `.env` (`XEROFY_ADMIN_MOBILE` and `XEROFY_ADMIN_PASSWORD`).

## API

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/profile`
- `PUT /api/profile`
- `POST /api/contact`
- `POST /api/events`
- `GET /api/admin/stats`
- `GET /api/admin/users`
- `GET /api/admin/contacts`
- `PATCH /api/admin/contacts/{id}?status_value=read`
