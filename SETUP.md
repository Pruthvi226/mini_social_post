# Complete Setup Guide for Mini Social Post Application

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Git
- GitHub account
- MongoDB Atlas account (free)
- Render account
- Vercel account

## Step 1: Local Development Setup

### 1.1 Clone and Initialize

```bash
# Navigate to the project directory
cd "Mini Social Post Application"

# Initialize git (if not already done)
git init
git add .
git commit -m "Initial commit: Social Post Application"
```

### 1.2 Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
# Copy the content from .env.example and update with your values
cp .env.example .env

# Edit .env with your MongoDB URI
# For now, use: mongodb://localhost:27017/social_post_app
# Or use MongoDB Atlas (see step 2)
```

**Backend .env example:**
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/social_post_app
JWT_SECRET=your_super_secret_jwt_key_12345
NODE_ENV=development
```

### 1.3 Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# .env content should be:
# REACT_APP_API_URL=http://localhost:5000/api
```

### 1.4 Run Locally

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# Server will run on http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
# App will open on http://localhost:3000
```

### 1.5 Test Locally

1. Open http://localhost:3000
2. Sign up with test account
3. Create a post with text
4. Create another post with an image
5. Like a post
6. Add comments
7. Verify everything works

---

## Step 2: MongoDB Atlas Setup

### 2.1 Create MongoDB Atlas Account

1. Go to https://www.mongodb.com/cloud/atlas
2. Click "Sign up with Email" or use Google/GitHub
3. Create a free account

### 2.2 Create Cluster

1. Click "Create a Project"
2. Name it "SocialPostApp"
3. Click "Create Project"
4. Click "Build a Cluster"
5. Choose "Free" tier
6. Select your preferred region (closest to you)
7. Click "Create Cluster" (takes 2-3 minutes)

### 2.3 Get Connection String

1. Click "Connect" on your cluster
2. Click "Connect your application"
3. Copy the connection string
4. It will look like:
   ```
   mongodb+srv://<username>:<password>@cluster.mongodb.net/social_post_app?retryWrites=true&w=majority
   ```

### 2.4 Create Database User

1. Go to "Database Access" in left menu
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Create username (e.g., `admin`)
5. Create strong password
6. Click "Add User"

### 2.5 Allow Network Access

1. Go to "Network Access" in left menu
2. Click "Add IP Address"
3. Select "Allow access from anywhere" (for testing)
4. Confirm

### 2.6 Update Backend .env

Replace `<username>` and `<password>` in your MongoDB URI:

```
MONGODB_URI=mongodb+srv://admin:your_password@cluster.mongodb.net/social_post_app?retryWrites=true&w=majority
```

---

## Step 3: GitHub Repository Setup

### 3.1 Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `Mini-Social-Post-Application`
3. Description: "A full-stack social media application with React, Node.js, and MongoDB"
4. Select "Public"
5. Click "Create repository"

### 3.2 Push Code to GitHub

```bash
# In your project root directory
git remote add origin https://github.com/YOUR_USERNAME/Mini-Social-Post-Application.git

git branch -M main

git push -u origin main
```

### 3.3 Verify Repository

Visit your repository URL to confirm all code is pushed.

---

## Step 4: Backend Deployment (Render)

### 4.1 Create Render Account

1. Go to https://render.com
2. Click "Sign up"
3. Sign up with GitHub (recommended)
4. Authorize Render to access your GitHub

### 4.2 Deploy Backend

1. Click "New +" button
2. Select "Web Service"
3. Connect to your GitHub repository
4. Search and select "Mini-Social-Post-Application"
5. Configure:
   - **Name**: `social-post-api` (or any name)
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`

### 4.3 Add Environment Variables

Click "Advanced" and add:

| Key | Value |
|-----|-------|
| `PORT` | `5000` |
| `MONGODB_URI` | Your MongoDB Atlas URI |
| `JWT_SECRET` | Generate a random string (e.g., use https://generatestring.com/) |
| `NODE_ENV` | `production` |

### 4.4 Deploy

1. Click "Create Web Service"
2. Wait 3-5 minutes for deployment
3. Once deployed, copy your service URL (e.g., `https://social-post-api.onrender.com`)

### 4.5 Verify Backend

Open in browser:
```
https://your-render-url.onrender.com/api/health
```

Should return: `{"message":"Server is running"}`

---

## Step 5: Frontend Deployment (Vercel)

### 5.1 Create Vercel Account

1. Go to https://vercel.com
2. Click "Sign up"
3. Sign up with GitHub (recommended)
4. Authorize Vercel

### 5.2 Deploy Frontend

1. Click "Add New..."
2. Select "Project"
3. Search and select "Mini-Social-Post-Application"
4. Configure:
   - **Framework**: React
   - **Project name**: `social-post-app` (or any name)

### 5.3 Add Environment Variables

Add new environment variable:

| Key | Value |
|-----|-------|
| `REACT_APP_API_URL` | `https://your-render-url.onrender.com/api` |

### 5.4 Deploy

1. Click "Deploy"
2. Wait 1-2 minutes for deployment
3. Once deployed, get your Vercel URL

### 5.5 Verify Frontend

Open the Vercel URL in browser and test:
- Sign up with new account
- Create posts
- Like posts
- Add comments

---

## Step 6: Final Testing

### Test Checklist

- [ ] Signup with new account
- [ ] Login works
- [ ] Create post with text only
- [ ] Create post with image only
- [ ] Create post with text + image
- [ ] View all posts in feed
- [ ] Like a post
- [ ] Unlike a post
- [ ] Add comment to post
- [ ] Delete own comment
- [ ] Delete own post
- [ ] Pagination works
- [ ] Can logout
- [ ] After logout, redirects to login

### Performance Testing

- Test on mobile devices
- Test in different browsers
- Check loading times
- Verify responsive design

---

## Troubleshooting

### Backend Issues

**MongoDB Connection Error**
- Verify MongoDB Atlas URI is correct
- Check username and password
- Ensure IP whitelist includes Render's IP
- Test connection string in MongoDB Compass

**Image Upload Not Working**
- Check `uploads/` folder exists
- Verify multer configuration
- Check file size (max 5MB)
- Check image format (jpeg, jpg, png, gif)

### Frontend Issues

**Cannot Connect to Backend**
- Check `REACT_APP_API_URL` environment variable
- Ensure backend is deployed and running
- Check CORS is enabled on backend
- Look at browser console for errors

**Authentication Not Working**
- Clear localStorage: `localStorage.clear()`
- Check JWT_SECRET matches on both frontend and backend
- Verify token is being stored in localStorage

### Deployment Issues

**Backend Not Starting**
- Check logs on Render dashboard
- Verify all environment variables are set
- Run locally with `npm run dev` first

**Frontend Not Deploying**
- Check build logs on Vercel
- Ensure no build errors locally
- Verify `npm run build` works

---

## Next Steps

1. **Add More Features**:
   - User profiles
   - Follow/unfollow users
   - Search functionality
   - Real-time notifications

2. **Optimization**:
   - Add caching
   - Optimize images
   - Implement lazy loading
   - Add loading skeletons

3. **Security**:
   - Add rate limiting
   - Implement email verification
   - Add password reset functionality
   - Add HTTPS enforcement

---

## Submission

### Fill Out Submission Form

Go to: https://forms.gle/eriRaMuN8Tu6t4Rs7

Include:
- GitHub Repository Link
- Deployed Frontend URL (Vercel)
- Deployed Backend URL (Render)
- Any additional features implemented

**Deadline: June 6, 2026**

---

## Contact

For questions or issues: hr@triplewsols.com
