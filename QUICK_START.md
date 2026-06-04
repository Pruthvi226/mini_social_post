# Quick Start Guide

Get your Mini Social Post Application running in 5 minutes!

## 1. Quick Local Setup

### Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with MongoDB URI (or use local MongoDB)
npm run dev
# ✅ Backend running on http://localhost:5000
```

### Frontend (in new terminal)
```bash
cd frontend
npm install
npm start
# ✅ App opens on http://localhost:3000
```

## 2. Test the App

1. **Sign up**: Create account with email & password
2. **Post**: Click "Create a Post" and add text or image
3. **Engage**: Like posts and add comments
4. **Logout**: Test login again

## 3. Deploy (Quick)

### Option A: Use Free Tier Services

**MongoDB** (Free):
1. Visit https://www.mongodb.com/cloud/atlas
2. Create account → Create cluster
3. Get connection string

**Backend** (Render):
1. Push to GitHub
2. Go to https://render.com
3. Create Web Service from GitHub repo
4. Add environment variables
5. Deploy ✅

**Frontend** (Vercel):
1. Go to https://vercel.com
2. Import GitHub repo
3. Add `REACT_APP_API_URL` env var
4. Deploy ✅

## Common Issues & Fixes

| Issue | Solution |
|-------|----------|
| Can't connect to DB | Check MongoDB URI, credentials, IP whitelist |
| 404 on API | Ensure backend is running on :5000 |
| Images not uploading | Check uploads/ folder exists, max size 5MB |
| Login not working | Clear browser cache/localStorage |
| CORS error | Verify backend has CORS enabled |

## Key Files

- **Backend**: `backend/server.js` (main server)
- **Frontend**: `frontend/src/App.js` (main app)
- **Models**: `backend/models/` (User & Post schemas)
- **API**: `backend/routes/` (all endpoints)
- **Components**: `frontend/src/components/` (UI components)

## API Quick Reference

```
POST   /api/auth/signup          - Register
POST   /api/auth/login           - Login
GET    /api/auth/me              - Get user
POST   /api/posts                - Create post
GET    /api/posts                - Get feed
POST   /api/posts/:id/like       - Like post
POST   /api/posts/:id/comment    - Add comment
DELETE /api/posts/:id            - Delete post
```

## Environment Variables

**Backend `.env`:**
```
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
JWT_SECRET=any-random-secret-key
NODE_ENV=development
```

**Frontend `.env`:**
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Need Help?

- 📧 Email: hr@triplewsols.com
- 📖 Read: [Full SETUP.md](./SETUP.md)
- 🐛 Debug: Check browser console + backend logs

---

**That's it! You're ready to code and deploy! 🚀**
