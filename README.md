# Mini Social Post Application

A full-stack social media application where users can create accounts, post text and images, like posts, and comment on them.

## Tech Stack

- **Frontend**: React.js with Material UI
- **Backend**: Node.js + Express
- **Database**: MongoDB
- **Deployment**:
  - Frontend: Vercel/Netlify
  - Backend: Render
  - Database: MongoDB Atlas

## Project Structure

```
Mini Social Post Application/
├── frontend/                 # React.js application
│   ├── public/
│   ├── src/
│   │   ├── api/             # API calls
│   │   ├── components/      # Reusable components
│   │   ├── pages/           # Page components
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── README.md
│
└── backend/                  # Node.js + Express server
    ├── models/              # MongoDB schemas
    ├── controllers/         # Business logic
    ├── routes/              # API routes
    ├── middleware/          # Authentication middleware
    ├── uploads/             # User uploaded images
    ├── server.js
    ├── package.json
    └── README.md
```

## Features Implemented

✅ User Authentication (Signup/Login with JWT)
✅ Create Posts (Text + Images)
✅ View Public Feed with Pagination
✅ Like/Unlike Posts
✅ Comment on Posts
✅ Delete Own Posts
✅ Delete Own Comments
✅ Real-time UI Updates
✅ Responsive Material UI Design

## Local Development Setup

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/social_post_app
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

4. Start backend:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start frontend:
```bash
npm start
```

The app will open at `http://localhost:3000`

## Deployment Guide

### Backend Deployment (Render)

1. **Prepare Repository**:
   - Push code to GitHub
   - Ensure `.env` file is in `.gitignore`

2. **Create Render Account**:
   - Visit [render.com](https://render.com)
   - Sign up with GitHub

3. **Deploy Backend**:
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Set build command: `npm install`
   - Set start command: `node server.js`
   - Add environment variables:
     - `PORT=5000`
     - `MONGODB_URI=your_mongodb_atlas_uri`
     - `JWT_SECRET=your_secret_key`
     - `NODE_ENV=production`
   - Deploy

4. **Note the Backend URL**: Copy the service URL (e.g., `https://your-app.onrender.com`)

### Database Setup (MongoDB Atlas)

1. **Create Cluster**:
   - Visit [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
   - Create free account
   - Create a cluster

2. **Get Connection String**:
   - Click "Connect"
   - Select "Connect your application"
   - Copy connection string
   - Replace `<username>` and `<password>`

3. **Create Collections**:
   - Create database: `social_post_app`
   - Collections are created automatically by Mongoose

### Frontend Deployment (Vercel)

1. **Build Frontend**:
```bash
npm run build
```

2. **Deploy to Vercel**:
   - Visit [vercel.com](https://vercel.com)
   - Import GitHub repository
   - Add environment variable:
     - `REACT_APP_API_URL=https://your-backend-url.onrender.com/api`
   - Deploy

3. **Production Build**:
   - Vercel automatically builds and deploys from main branch

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires token)

### Posts
- `POST /api/posts` - Create post (with optional image)
- `GET /api/posts?page=1` - Get posts with pagination
- `GET /api/posts/:id` - Get single post
- `POST /api/posts/:id/like` - Like/unlike post
- `POST /api/posts/:id/comment` - Add comment
- `DELETE /api/posts/:id/comment/:commentId` - Delete comment
- `DELETE /api/posts/:id` - Delete post

## Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  username: String (unique),
  email: String (unique),
  password: String (hashed),
  createdAt: Date
}
```

### Post Collection
```javascript
{
  _id: ObjectId,
  author: ObjectId (User),
  authorUsername: String,
  text: String,
  image: String (file path),
  likes: {
    count: Number,
    users: [ObjectId]
  },
  comments: [
    {
      author: ObjectId,
      authorUsername: String,
      text: String,
      createdAt: Date
    }
  ],
  createdAt: Date
}
```

## Best Practices Implemented

✅ Clean and organized code structure
✅ Input validation and error handling
✅ JWT authentication and authorization
✅ Password hashing with bcryptjs
✅ CORS enabled for frontend-backend communication
✅ Image upload handling with multer
✅ Pagination for feed performance
✅ Responsive Material UI design
✅ Comments and documentation
✅ Environment variables for configuration

## Troubleshooting

### Backend Connection Issues
- Ensure MongoDB URI is correct
- Check if port 5000 is available
- Verify JWT_SECRET is set

### Frontend Not Connecting to Backend
- Check if backend is running on port 5000
- Verify `REACT_APP_API_URL` is correct
- Check browser console for CORS errors

### Image Upload Issues
- Ensure `uploads/` folder exists
- Check file size limit (5MB)
- Verify image format is supported (jpeg, jpg, png, gif)

## Support

For issues or questions, contact: hr@triplewsols.com

## Submission Checklist

- [ ] GitHub repository created and public
- [ ] Separate frontend and backend folders
- [ ] Backend deployed on Render
- [ ] Frontend deployed on Vercel/Netlify
- [ ] MongoDB Atlas database set up
- [ ] All features implemented and tested
- [ ] README files in both frontend and backend folders
- [ ] Clean, well-commented code
- [ ] Environment files properly configured

---

**Deadline**: June 6, 2026
