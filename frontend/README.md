# Mini Social Post Application - Frontend

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file (copy from `.env.example`):
```bash
REACT_APP_API_URL=http://localhost:5000/api
```

3. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## Features

- User Signup & Login
- Create Posts with Text and Images
- View Public Feed with Pagination
- Like Posts
- Comment on Posts
- Delete Own Posts and Comments
- Real-time UI Updates

## Deployment to Vercel

1. Push code to GitHub
2. Go to [Vercel.com](https://vercel.com/)
3. Import your GitHub repository
4. Set environment variables
5. Deploy

## Environment Variables for Production

```
REACT_APP_API_URL=https://your-backend-url.onrender.com/api
```
