# Project Overview & File Structure

## Complete Project Structure

```
Mini Social Post Application/
│
├── 📄 README.md                        # Main project guide
├── 📄 QUICK_START.md                   # 5-minute setup guide
├── 📄 SETUP.md                         # Detailed setup instructions
├── 📄 FEATURES.md                      # All features implemented
├── 📄 API_DOCUMENTATION.md             # API endpoints guide
├── 📄 DEVELOPMENT.md                   # Development best practices
├── 📄 TROUBLESHOOTING.md               # Deployment troubleshooting
├── 📄 PROJECT_STRUCTURE.md             # This file
├── 📄 .gitignore                       # Git ignore rules
│
├── 📁 backend/                         # Node.js + Express API
│   ├── 📁 models/
│   │   ├── User.js                     # User schema & password hashing
│   │   └── Post.js                     # Post schema with likes & comments
│   │
│   ├── 📁 routes/
│   │   ├── authRoutes.js               # Signup, Login, GetMe endpoints
│   │   └── postRoutes.js               # Post CRUD & interactions
│   │
│   ├── 📁 controllers/
│   │   ├── authController.js           # Auth business logic
│   │   └── postController.js           # Post business logic
│   │
│   ├── 📁 middleware/
│   │   └── auth.js                     # JWT verification middleware
│   │
│   ├── 📁 uploads/                     # User uploaded images
│   │   └── .gitkeep                    # Keep folder in git
│   │
│   ├── 📄 server.js                    # Main server file
│   ├── 📄 package.json                 # Dependencies
│   ├── 📄 .env.example                 # Environment variables template
│   ├── 📄 render.json                  # Render deployment config
│   ├── 📄 .gitignore                   # Git ignore rules
│   └── 📄 README.md                    # Backend guide
│
└── 📁 frontend/                        # React.js application
    ├── 📁 public/
    │   ├── index.html                  # Main HTML file
    │   └── favicon.ico                 # Browser tab icon
    │
    ├── 📁 src/
    │   ├── 📁 api/
    │   │   └── api.js                  # All API calls & axios config
    │   │
    │   ├── 📁 components/
    │   │   ├── CreatePost.js           # Post creation form
    │   │   ├── PostCard.js             # Individual post display
    │   │   └── ProtectedRoute.js       # Route protection HOC
    │   │
    │   ├── 📁 pages/
    │   │   ├── Signup.js               # Signup page
    │   │   ├── Login.js                # Login page
    │   │   └── Feed.js                 # Main feed page
    │   │
    │   ├── 📁 styles/
    │   │   └── global.css              # Global styling
    │   │
    │   ├── 📄 App.js                   # Main app with routing
    │   └── 📄 index.js                 # React entry point
    │
    ├── 📄 package.json                 # Dependencies
    ├── 📄 .env.example                 # Environment variables template
    ├── 📄 vercel.json                  # Vercel deployment config
    ├── 📄 .gitignore                   # Git ignore rules
    └── 📄 README.md                    # Frontend guide
```

---

## File Descriptions

### Root Level Files

#### README.md
- Main project documentation
- Project overview
- Tech stack explanation
- Setup instructions
- API endpoints overview
- Database schema
- Best practices
- Deployment guide
- Troubleshooting links

#### QUICK_START.md
- Fast 5-minute setup guide
- Minimal instructions
- Common issues & fixes
- API quick reference

#### SETUP.md
- Step-by-step setup guide
- Prerequisites list
- Local development setup
- MongoDB Atlas setup (detailed)
- GitHub repository setup
- Render deployment guide
- Vercel deployment guide
- Final testing checklist

#### FEATURES.md
- Detailed feature explanations
- Implementation details for each feature
- Code file references
- Database schema for each feature
- Usage instructions
- Bonus features ideas
- Testing checklist

#### API_DOCUMENTATION.md
- Complete API reference
- All endpoints documented
- Request/response examples
- Error codes explained
- Example requests (curl, fetch, JavaScript)
- Testing tools recommendation
- Rate limiting notes
- Security notes

#### DEVELOPMENT.md
- Development workflow
- Project structure best practices
- Code quality tips
- Testing checklist
- Common issues & solutions
- Performance optimization
- Debugging tips
- Git workflow
- Learning resources

#### TROUBLESHOOTING.md
- MongoDB issues & solutions
- Render deployment issues
- Vercel deployment issues
- Common API errors
- Database issues
- Performance optimization
- Monitoring & logging
- Recovery procedures

---

## Backend Files

### models/User.js
**Purpose**: User database schema

**Key Features**:
- Email & username (both unique)
- Password hashing with bcryptjs
- Password comparison method
- Created date tracking

**Uses**:
- User registration
- User login
- User authentication

### models/Post.js
**Purpose**: Post database schema

**Key Features**:
- Author reference to User
- Text content (optional)
- Image path (optional)
- Likes with user IDs array
- Comments array with author info
- Timestamps

**Uses**:
- Creating posts
- Storing likes
- Storing comments
- Feed retrieval

### controllers/authController.js
**Purpose**: Authentication business logic

**Functions**:
- `signup`: Create new user account
- `login`: Authenticate user
- `getMe`: Get current user info

**Uses**:
- Called by authRoutes
- Handles user registration & login

### controllers/postController.js
**Purpose**: Post operations business logic

**Functions**:
- `createPost`: Create new post
- `getAllPosts`: Get posts with pagination
- `getPostById`: Get single post
- `likePost`: Like/unlike post
- `addComment`: Add comment to post
- `deleteComment`: Remove comment
- `deletePost`: Delete post

**Uses**:
- Called by postRoutes
- Handles all post operations

### routes/authRoutes.js
**Purpose**: Authentication API endpoints

**Endpoints**:
- `POST /signup`
- `POST /login`
- `GET /me` (protected)

**Uses**:
- Frontend authentication
- User login/logout

### routes/postRoutes.js
**Purpose**: Post API endpoints

**Endpoints**:
- `POST /` (create post)
- `GET /` (get all posts)
- `GET /:id` (get single post)
- `POST /:id/like` (like post)
- `POST /:id/comment` (add comment)
- `DELETE /:id/comment/:commentId` (delete comment)
- `DELETE /:id` (delete post)

**Features**:
- Multer for image upload
- File type validation
- File size limit (5MB)

### middleware/auth.js
**Purpose**: JWT authentication verification

**Function**:
- Verifies JWT token
- Extracts user ID
- Allows/denies access

**Uses**:
- Protects routes
- Identifies current user

### server.js
**Purpose**: Main server application

**Features**:
- Express app initialization
- MongoDB connection
- CORS enabled
- Routes registration
- Static file serving
- Error handling
- Server start

---

## Frontend Files

### api/api.js
**Purpose**: All API communication

**Functions**:
- `signup`: Register user
- `login`: Login user
- `getCurrentUser`: Get logged-in user
- `createPost`: Create post
- `getAllPosts`: Get feed
- `likePost`: Like post
- `addComment`: Add comment
- `deleteComment`: Delete comment
- `deletePost`: Delete post
- `setAuthToken`: Set JWT in header

**Uses**:
- All API calls from components
- Token management
- Axios configuration

### pages/Signup.js
**Purpose**: User registration page

**Features**:
- Form inputs for signup
- Error handling
- Form validation
- Redirect on success
- Link to login page

**Uses**:
- New user registration
- Account creation

### pages/Login.js
**Purpose**: User login page

**Features**:
- Form inputs for login
- Error handling
- Token storage
- Redirect to feed
- Link to signup page

**Uses**:
- User authentication
- Session management

### pages/Feed.js
**Purpose**: Main social feed page

**Features**:
- Display all posts
- Create new post form
- Pagination
- User info display
- Logout button
- AppBar header
- Loading states

**Uses**:
- View all posts
- Main app page

### components/CreatePost.js
**Purpose**: Post creation form component

**Features**:
- Text input
- Image upload
- Image preview
- Remove image option
- Form validation
- Error messages
- Success notification
- Auto-clear form

**Uses**:
- Create new posts
- Reusable component

### components/PostCard.js
**Purpose**: Individual post display component

**Features**:
- Post content display
- Author info & avatar
- Image display
- Like button & count
- Comment button & count
- Comment section
- Comment input
- Delete post (own only)
- Delete comment (own only)
- Timestamps
- Real-time updates

**Uses**:
- Display posts in feed
- Reusable for each post

### components/ProtectedRoute.js
**Purpose**: Route protection HOC

**Features**:
- Check for auth token
- Redirect to login if not authenticated

**Uses**:
- Protect authenticated routes
- Can wrap Feed route

### App.js
**Purpose**: Main app component

**Features**:
- React Router setup
- Material UI theme
- Route definitions
- Theme provider

**Routes**:
- `/signup`
- `/login`
- `/feed`
- `/` → redirect to `/feed`

### index.js
**Purpose**: React entry point

**Features**:
- Root component rendering
- StrictMode enabled

### styles/global.css
**Purpose**: Global styling

**Styles**:
- Font configuration
- Scrollbar styling
- Animations
- Global transitions
- Loading spinner animation
- Fade-in animation

---

## Configuration Files

### Backend

**package.json**
- Dependencies: express, mongoose, jwt, bcryptjs, cors, multer
- Dev Dependencies: nodemon
- Scripts: start, dev

**render.json**
- Build command: npm install
- Start command: node server.js
- Environment variables configuration

**.env.example**
- PORT (template)
- MONGODB_URI (template)
- JWT_SECRET (template)
- NODE_ENV (template)

**.gitignore**
- node_modules/
- .env
- uploads/
- .DS_Store
- logs

### Frontend

**package.json**
- Dependencies: react, react-router, axios, @mui/material
- Scripts: start, build, test

**vercel.json**
- Build command: npm run build
- Output directory: build
- Environment variables configuration

**.env.example**
- REACT_APP_API_URL (template)

**.gitignore**
- .env
- node_modules/
- build/
- .DS_Store

---

## Data Flow

### Signup/Login Flow
```
Frontend (Signup.js)
    ↓
api.js (signup function)
    ↓
Backend /api/auth/signup
    ↓
authController.signup
    ↓
User model (create & hash)
    ↓
MongoDB (save user)
    ↓
Response: token + user data
    ↓
Frontend (store token, redirect)
```

### Create Post Flow
```
Frontend (CreatePost.js)
    ↓
api.js (createPost function)
    ↓
Backend /api/posts (POST)
    ↓
postController.createPost
    ↓
Post model (create)
    ↓
MongoDB (save post)
    ↓
Response: post object
    ↓
Frontend (update feed)
```

### Get Feed Flow
```
Frontend (Feed.js)
    ↓
api.js (getAllPosts function)
    ↓
Backend /api/posts (GET)
    ↓
postController.getAllPosts
    ↓
Post model (find with pagination)
    ↓
MongoDB (query posts)
    ↓
Response: posts array + pagination
    ↓
Frontend (render posts)
```

---

## Key Technologies

### Backend
- **Node.js**: Runtime
- **Express**: Web framework
- **MongoDB**: Database
- **Mongoose**: ODM
- **JWT**: Authentication
- **bcryptjs**: Password hashing
- **Multer**: File upload
- **CORS**: Cross-origin requests

### Frontend
- **React**: UI library
- **React Router**: Navigation
- **Axios**: HTTP client
- **Material-UI**: Component library
- **Emotion**: CSS-in-JS

---

## Deployment Architecture

```
GitHub Repository
    ↓
    ├── Backend
    ↓
Render (Backend Hosting)
    ↓
    └── [Node.js Server]
    ↓
    │
    ├── Frontend
    ↓
Vercel (Frontend Hosting)
    ↓
    └── [React App]
    ↓
    │
    └── MongoDB Atlas (Database)
        └── [Cloud MongoDB]
```

---

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/social_post_app
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

---

## Important Notes

1. **Security**:
   - Never commit .env files
   - Always hash passwords
   - Validate all inputs
   - Use HTTPS in production

2. **Performance**:
   - Use pagination
   - Optimize images
   - Add indexes
   - Implement caching

3. **Best Practices**:
   - Separate concerns
   - DRY principle
   - Comments in code
   - Consistent naming

4. **Testing**:
   - Test locally first
   - Check all features
   - Test on mobile
   - Verify error handling

---

## Quick Reference

### Most Used Files
- **Frontend**: `src/App.js`, `pages/Feed.js`, `components/PostCard.js`
- **Backend**: `server.js`, `models/Post.js`, `controllers/postController.js`
- **Database**: MongoDB Atlas dashboard

### Key Commands
```bash
# Backend
npm run dev              # Start development server
npm start               # Start production server

# Frontend
npm start               # Start development server
npm run build          # Build for production

# Git
git push origin main   # Push to GitHub
```

### Important URLs
- **Local Backend**: http://localhost:5000
- **Local Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **MongoDB Atlas**: https://cloud.mongodb.com
- **Render Dashboard**: https://dashboard.render.com
- **Vercel Dashboard**: https://vercel.com/dashboard

---

**Last Updated**: June 2024
**Version**: 1.0.0
**Status**: Production Ready
