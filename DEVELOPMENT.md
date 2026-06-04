# Development Tips & Best Practices

## Project Structure Best Practices

```
Mini Social Post Application/
├── backend/
│   ├── models/          # Database schemas
│   ├── routes/          # API endpoints
│   ├── controllers/     # Business logic
│   ├── middleware/      # Auth, error handling
│   ├── uploads/         # User uploads
│   ├── server.js        # Entry point
│   └── package.json
│
├── frontend/
│   ├── public/          # Static files
│   ├── src/
│   │   ├── api/         # API calls
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── styles/      # CSS files
│   │   ├── App.js       # Main component
│   │   └── index.js     # Entry point
│   └── package.json
│
└── docs/
    ├── README.md        # Main guide
    ├── SETUP.md         # Setup instructions
    ├── API_DOCUMENTATION.md
    └── FEATURES.md
```

---

## Development Workflow

### Daily Development

1. **Start Backend**:
   ```bash
   cd backend
   npm run dev
   ```

2. **Start Frontend** (new terminal):
   ```bash
   cd frontend
   npm start
   ```

3. **Make Changes**:
   - Edit code
   - Changes auto-reload (nodemon for backend, react-scripts for frontend)

4. **Test Changes**:
   - Test in browser at http://localhost:3000
   - Check backend console for errors

5. **Commit Changes**:
   ```bash
   git add .
   git commit -m "Your commit message"
   git push origin main
   ```

---

## Code Quality Tips

### Backend Best Practices

1. **Error Handling**:
   ```javascript
   try {
     // code
   } catch (error) {
     res.status(500).json({ message: error.message });
   }
   ```

2. **Input Validation**:
   ```javascript
   if (!email || !password) {
     return res.status(400).json({ message: 'Missing fields' });
   }
   ```

3. **Use Async/Await**:
   ```javascript
   const user = await User.findById(id);
   // Better than callbacks
   ```

4. **Separate Concerns**:
   - Models: Database logic
   - Controllers: Business logic
   - Routes: API endpoints
   - Middleware: Cross-cutting concerns

### Frontend Best Practices

1. **Component Organization**:
   - One component per file
   - Component folder per feature
   - Shared components in `components/`

2. **State Management**:
   ```javascript
   const [loading, setLoading] = useState(false);
   const [error, setError] = useState('');
   // Clear error/loading states appropriately
   ```

3. **Error Handling**:
   ```javascript
   try {
     // API call
   } catch (error) {
     setError(error.response?.data?.message || 'Error');
   }
   ```

4. **Use Hooks**:
   - `useState` for local state
   - `useEffect` for side effects
   - `useContext` for shared state

---

## Testing Your Application

### Manual Testing Checklist

- [ ] **Authentication**
  - [ ] Signup with valid data
  - [ ] Signup fails with duplicate email
  - [ ] Signup fails with mismatched passwords
  - [ ] Login with correct credentials
  - [ ] Login fails with wrong password
  - [ ] Logout works

- [ ] **Posts**
  - [ ] Create post with text
  - [ ] Create post with image
  - [ ] Create post with text + image
  - [ ] Cannot create post with neither
  - [ ] Posts appear in feed
  - [ ] Delete own post
  - [ ] Cannot delete others' posts

- [ ] **Interactions**
  - [ ] Like post increases count
  - [ ] Unlike decreases count
  - [ ] Cannot double-like
  - [ ] Add comment
  - [ ] Delete own comment
  - [ ] Post owner can delete comment

- [ ] **UI/UX**
  - [ ] Error messages display
  - [ ] Loading states show
  - [ ] Success messages show
  - [ ] Forms clear after submit
  - [ ] Images display correctly
  - [ ] Responsive on mobile

---

## Common Issues & Solutions

### Backend Issues

**MongoDB Connection Error**
```
Error: connect ECONNREFUSED
```
Solution:
- Check MongoDB URI
- Verify credentials
- Check IP whitelist on MongoDB Atlas

**PORT Already in Use**
```
Error: listen EADDRINUSE: address already in use :::5000
```
Solution:
```bash
# Find process using port 5000
lsof -i :5000
# Kill process
kill -9 <PID>
```

**CORS Error**
```
Access to XMLHttpRequest blocked by CORS policy
```
Solution:
- Check CORS is enabled in `server.js`
- Verify frontend URL matches

### Frontend Issues

**API Not Responding**
- Check backend is running
- Verify `REACT_APP_API_URL` is correct
- Check browser console for errors

**Images Not Loading**
- Check image path is correct
- Verify backend is serving uploads folder
- Check file exists in uploads/

**Token Not Persisting**
- Check localStorage is not disabled
- Verify token is being saved
- Check Auth header is being sent

---

## Performance Optimization

### Backend

1. **Add Indexing**:
   ```javascript
   userSchema.index({ email: 1 });
   ```

2. **Limit Query Results**:
   ```javascript
   const posts = await Post.find().limit(10).skip(skip);
   ```

3. **Select Only Needed Fields**:
   ```javascript
   const user = await User.findById(id).select('-password');
   ```

### Frontend

1. **Lazy Loading Components**:
   ```javascript
   const Feed = lazy(() => import('./pages/Feed'));
   ```

2. **Memoization**:
   ```javascript
   const PostCard = memo(({ post }) => (...));
   ```

3. **Image Optimization**:
   - Compress images before upload
   - Use WebP format if supported
   - Lazy load images

---

## Debugging Tips

### Backend Debugging

1. **Console Logs**:
   ```javascript
   console.log('User ID:', req.userId);
   ```

2. **Error Stack**:
   ```javascript
   console.error(error.stack);
   ```

3. **MongoDB Compass**:
   - Visual database explorer
   - Check documents directly

### Frontend Debugging

1. **React Developer Tools**:
   - Chrome extension
   - Inspect component state
   - Track renders

2. **Browser Console**:
   - Check for errors
   - Network tab for API calls
   - Application tab for localStorage

3. **Breakpoints**:
   ```javascript
   debugger; // Pauses execution
   ```

---

## Git Workflow

### Committing Code

```bash
# Check what changed
git status

# Add all changes
git add .

# Commit with message
git commit -m "Add like feature"

# Push to GitHub
git push origin main
```

### Good Commit Messages

✅ Good:
- "Add user authentication"
- "Fix comment deletion bug"
- "Improve feed performance"

❌ Bad:
- "Update"
- "Fix stuff"
- "asdfghjkl"

### Before Deployment

```bash
# Pull latest changes
git pull origin main

# Install new dependencies
npm install (in both folders)

# Test locally
npm run dev (backend)
npm start (frontend)

# Commit if needed
git add .
git commit -m "Update dependencies"
git push
```

---

## Production Deployment Checklist

- [ ] All features tested locally
- [ ] No console errors or warnings
- [ ] Environment variables configured
- [ ] Database backups set up
- [ ] HTTPS enabled
- [ ] Error logging set up
- [ ] Rate limiting configured
- [ ] CORS configured for production
- [ ] Images optimized
- [ ] Code reviewed

---

## Security Considerations

1. **Never commit .env files**
   - Add to .gitignore
   - Use environment variables

2. **Validate all inputs**
   ```javascript
   if (!email.includes('@')) {
     return res.status(400).json({ message: 'Invalid email' });
   }
   ```

3. **Hash passwords**
   ```javascript
   this.password = await bcrypt.hash(this.password, 10);
   ```

4. **Protect sensitive data**
   - Never log passwords
   - Don't send passwords in responses

5. **Use HTTPS in production**
   - Both frontend and backend
   - Free SSL with Let's Encrypt

---

## Learning Resources

### Backend (Node.js/Express)
- [Express.js Official Docs](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [JWT Best Practices](https://tools.ietf.org/html/rfc7519)

### Frontend (React)
- [React Official Docs](https://react.dev/)
- [Material-UI Documentation](https://mui.com/)
- [React Router Docs](https://reactrouter.com/)

### Deployment
- [Render Documentation](https://render.com/docs)
- [Vercel Documentation](https://vercel.com/docs)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)

---

## Additional Features to Add

1. **Search Posts**
   - Full-text search
   - Filter by date, author

2. **User Profiles**
   - User bio
   - Profile picture
   - List of user's posts

3. **Follow System**
   - Follow/unfollow users
   - See only followed users' posts

4. **Notifications**
   - Real-time notifications
   - Email notifications

5. **Rich Text Editor**
   - Format text (bold, italic, etc.)
   - @mentions
   - #hashtags

---

## Performance Metrics to Track

- Page load time
- API response time
- Database query time
- Image load time
- User session duration

Use tools like:
- Chrome DevTools
- Lighthouse
- MongoDB Compass
- Render logs

---

## Support & Help

- 📚 **Documentation**: Read README.md and SETUP.md
- 🐛 **Debugging**: Check browser console and backend logs
- 💬 **Stack Overflow**: Search common React/Node.js issues
- 📧 **Email**: hr@triplewsols.com

---

**Happy Coding! 🚀**
