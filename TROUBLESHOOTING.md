# Deployment Troubleshooting Guide

## Before Deployment

### Checklist

- [ ] All code pushed to GitHub
- [ ] `.env` file in `.gitignore`
- [ ] No hardcoded credentials
- [ ] MongoDB Atlas account created
- [ ] Render account created  
- [ ] Vercel account created

---

## MongoDB Atlas Issues

### Issue: Cannot Connect to Database

**Symptoms**:
```
Error: connect ECONNREFUSED
MongooseServerSelectionError
```

**Solutions**:

1. **Check Connection String**:
   - Go to MongoDB Atlas → Clusters → Connect
   - Select "Connect your application"
   - Copy the exact string
   - Replace `<username>` and `<password>`

2. **Verify Credentials**:
   - Username: Exactly as created in Database Access
   - Password: Must be URL-encoded if special characters
     ```
     ! → %21
     # → %23
     $ → %24
     % → %25
     & → %26
     @ → %40
     ```

3. **Check IP Whitelist**:
   - Go to Network Access
   - Click "Add IP Address"
   - Select "Allow access from anywhere" (for testing)
   - Or add your Render server IP

4. **Test Connection Locally**:
   - Use MongoDB Compass
   - Connect with same URI
   - Verify you can access the database

### Issue: Database Access Denied

**Solution**:
- Go to Database Access
- Edit user
- Regenerate password
- Update .env

---

## Backend (Render) Deployment Issues

### Issue: Deployment Fails

**Symptoms**:
```
Deployment failed
Build failed
```

**Solutions**:

1. **Check Build Logs**:
   - Open Render dashboard
   - Go to your service
   - Click "Logs"
   - Read error messages carefully

2. **Verify package.json**:
   - All dependencies listed
   - No syntax errors
   - Start command is correct: `node server.js`

3. **Test Locally First**:
   ```bash
   cd backend
   npm install
   npm start
   # Should see: "Server running on port 5000"
   ```

4. **Check for node_modules**:
   - Should NOT be in GitHub
   - Should be in .gitignore
   - Render will install them

### Issue: Port Binding Error

**Symptoms**:
```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solution**:
- Render uses environment variable PORT
- Ensure: `app.listen(process.env.PORT || 5000)`
- Check server.js has correct port setup

### Issue: Cannot Access Backend URL

**Symptoms**:
```
Failed to fetch from https://app.onrender.com/api/posts
404 Not Found
```

**Solutions**:

1. **Verify Service is Running**:
   - Go to Render dashboard
   - Check service status is "Running"
   - Check logs for errors

2. **Check Environment Variables**:
   - All required env vars set
   - MongoDB URI is correct
   - JWT_SECRET is set

3. **Test Health Endpoint**:
   ```
   https://your-render-url.onrender.com/api/health
   ```
   Should return: `{"message":"Server is running"}`

4. **Check CORS**:
   - Verify `cors()` is enabled in server.js
   - If frontend on different domain, configure:
   ```javascript
   app.use(cors({
     origin: 'https://your-vercel-url.vercel.app'
   }));
   ```

### Issue: Images Not Uploading

**Symptoms**:
```
POST /api/posts 500 Internal Server Error
```

**Solutions**:

1. **Check Uploads Folder**:
   - Must exist before deployment
   - Create `backend/uploads/.gitkeep` to track it

2. **Verify File Permissions**:
   - Render may have different permissions
   - Use absolute paths for uploads

3. **Check File Size Limit**:
   - Default: 5MB
   - Change in `backend/routes/postRoutes.js`:
   ```javascript
   limits: { fileSize: 10 * 1024 * 1024 } // 10MB
   ```

4. **Alternative: Use Cloud Storage**:
   - Store images in AWS S3 or similar
   - Return image URL instead of file path

---

## Frontend (Vercel) Deployment Issues

### Issue: Build Fails

**Symptoms**:
```
Build failed
Error: Module not found
```

**Solutions**:

1. **Check Build Logs**:
   - Go to Vercel → your project
   - Click "Deployments"
   - Click failed deployment
   - Check build output

2. **Verify Dependencies**:
   - All imports must have corresponding packages in package.json
   - Test build locally:
   ```bash
   cd frontend
   npm run build
   # Check for errors
   ```

3. **Check Environment Variables**:
   - Go to Settings → Environment Variables
   - Add `REACT_APP_API_URL`
   - Redeploy

### Issue: Cannot Connect to Backend

**Symptoms**:
```
Failed to fetch from http://localhost:5000/api/posts
NetworkError when attempting to fetch resource
```

**Solution**:

1. **Verify API URL**:
   - Check Vercel environment variables
   - `REACT_APP_API_URL` should be Render URL, not localhost
   ```
   REACT_APP_API_URL=https://your-render-url.onrender.com/api
   ```

2. **Rebuild After Changing Env Var**:
   - Vercel doesn't auto-rebuild
   - Go to Deployments
   - Click "Redeploy" on latest commit

3. **Check Backend CORS**:
   - Backend must allow Vercel domain
   - Check `backend/server.js`:
   ```javascript
   app.use(cors());
   ```

4. **Test API Directly**:
   ```javascript
   // In browser console
   fetch('https://your-render-url.onrender.com/api/health')
     .then(r => r.json())
     .then(console.log)
   ```

### Issue: 404 Not Found

**Symptoms**:
```
Cannot GET /
```

**Solution**:
- Vercel needs `vercel.json` for single-page app routing
- Or ensure React Router handles all routes

### Issue: Performance Issues

**Solution**:
- Enable Vercel Analytics
- Optimize images
- Use lazy loading for components
- Check Lighthouse score

---

## Common API Errors

### 401 Unauthorized

**Cause**: Missing or invalid token

**Fix**:
```javascript
// Frontend: Check token is being sent
const token = localStorage.getItem('token');
if (!token) {
  // Redirect to login
  navigate('/login');
}
```

### 403 Forbidden

**Cause**: User not authorized for action

**Fix**:
- Can only delete own posts
- Can only delete own comments
- Post author can delete any comment

### 500 Internal Server Error

**Cause**: Backend error

**Fix**:
1. Check Render logs
2. Verify MongoDB connection
3. Ensure environment variables correct

---

## Database Issues

### Issue: Collections Not Created

**Cause**: MongoDB creates collections when first document inserted

**Fix**: Make first post, collections created automatically

### Issue: Cannot See Data in MongoDB

**Solution**:
1. Use MongoDB Compass
2. Go to Database Access, create user with readWrite role
3. Or use MongoDB Atlas web UI:
   - Go to Databases
   - Click Browse Collections
   - Verify data is there

### Issue: Data Not Persisting

**Cause**: Using local MongoDB instead of Atlas

**Fix**:
- Ensure MongoDB URI points to Atlas
- Check credentials correct
- Verify IP whitelist

---

## Performance Optimization

### Backend

1. **Add Database Indexes**:
```javascript
userSchema.index({ email: 1 });
postSchema.index({ createdAt: -1 });
```

2. **Enable Response Compression**:
```javascript
const compression = require('compression');
app.use(compression());
```

3. **Add Caching Headers**:
```javascript
app.use((req, res, next) => {
  res.set('Cache-Control', 'public, max-age=3600');
  next();
});
```

### Frontend

1. **Code Splitting**:
```javascript
const Feed = lazy(() => import('./pages/Feed'));
```

2. **Image Optimization**:
```javascript
<img src={image} alt="post" style={{maxWidth: '100%'}} />
```

3. **Memoization**:
```javascript
const PostCard = React.memo(({ post }) => (...));
```

---

## Monitoring & Logging

### Backend Monitoring

1. **Render Logs**:
   - Check real-time logs
   - Set up alerts for errors

2. **MongoDB Monitoring**:
   - Performance Advisor in Atlas
   - Query profiling

### Frontend Monitoring

1. **Vercel Analytics**:
   - Track page speed
   - Monitor errors

2. **Sentry Integration**:
   ```bash
   npm install @sentry/react
   ```

---

## Rollback & Recovery

### If Deployment Goes Wrong

1. **Backend**:
   - Go to Render → Deployments
   - Select previous working version
   - Click "Redeploy"

2. **Frontend**:
   - Go to Vercel → Deployments
   - Select previous working version
   - Click "Redeploy"

### Database Recovery

- MongoDB Atlas keeps backups
- Go to Backups
- Can restore to specific point in time

---

## Post-Deployment Checklist

- [ ] Backend API is responding
- [ ] Frontend loads without errors
- [ ] Can signup with new account
- [ ] Can login with credentials
- [ ] Can create posts with text
- [ ] Can upload images
- [ ] Can like/unlike posts
- [ ] Can comment on posts
- [ ] Can delete own posts
- [ ] Can delete own comments
- [ ] Feed pagination works
- [ ] Logout works
- [ ] Responsive on mobile
- [ ] No console errors
- [ ] Page load time < 3 seconds

---

## Support

**Still having issues?**

1. **Check Logs**:
   - Render: Logs tab
   - Vercel: Deployments tab
   - MongoDB: Activity Monitor

2. **Google the Error**:
   - Copy exact error message
   - Search Stack Overflow
   - Check official docs

3. **Ask for Help**:
   - hr@triplewsols.com
   - Include error message and logs
   - Provide GitHub repo link

---

**Remember**: Test everything locally before deploying! 🚀
