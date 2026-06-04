# Mini Social Post Application - Backend

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file (copy from `.env.example`):
```bash
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/social_post_app
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

3. Get MongoDB Atlas Connection String:
- Visit [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create a free account
- Create a cluster
- Get the connection string and add your username/password

4. Start the server:
```bash
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires token)

### Posts
- `POST /api/posts` - Create a post (with optional image)
- `GET /api/posts` - Get all posts with pagination
- `GET /api/posts/:id` - Get single post
- `POST /api/posts/:id/like` - Like/Unlike a post
- `POST /api/posts/:id/comment` - Add comment
- `DELETE /api/posts/:id/comment/:commentId` - Delete comment
- `DELETE /api/posts/:id` - Delete post

## Deployment to Render

1. Push code to GitHub
2. Go to [Render.com](https://render.com/)
3. Create new Web Service
4. Connect your GitHub repo
5. Set environment variables
6. Deploy
