# Student Registration

The server saves registrations to MongoDB. By default it connects to the local
`studentDB` database at `mongodb://127.0.0.1:27017/studentDB`.

To use MongoDB Atlas, copy `.env.example` to `.env`, replace the URI with your
Atlas connection string, then start the server:

```powershell
Copy-Item .env.example .env
npm install
npm start
```

Keep `.env` private and do not commit database credentials. Open
`http://localhost:3000` to register students. Registrations are stored in the
`students` collection; `GET /students` returns saved records.
