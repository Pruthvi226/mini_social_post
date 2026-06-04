# API Documentation

## Base URL

**Development**: `http://localhost:5000/api`
**Production**: `https://your-render-url.onrender.com/api`

## Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

---

## Authentication Endpoints

### 1. Signup

Register a new user account.

**Endpoint**: `POST /auth/signup`

**Request Body**:
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "securePassword123",
  "passwordConfirm": "securePassword123"
}
```

**Success Response** (201):
```json
{
  "message": "User created successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "john_doe",
    "email": "john@example.com"
  }
}
```

**Error Response** (400):
```json
{
  "message": "Email or username already exists"
}
```

---

### 2. Login

Authenticate user and get JWT token.

**Endpoint**: `POST /auth/login`

**Request Body**:
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Success Response** (200):
```json
{
  "message": "Logged in successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "john_doe",
    "email": "john@example.com"
  }
}
```

**Error Response** (400):
```json
{
  "message": "Invalid credentials"
}
```

---

### 3. Get Current User

Get information about the logged-in user.

**Endpoint**: `GET /auth/me`

**Headers**: `Authorization: Bearer <token>`

**Success Response** (200):
```json
{
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "john_doe",
    "email": "john@example.com"
  }
}
```

**Error Response** (401):
```json
{
  "message": "Token is not valid"
}
```

---

## Post Endpoints

### 1. Create Post

Create a new post with text and/or image.

**Endpoint**: `POST /posts`

**Headers**: `Authorization: Bearer <token>`

**Request Body** (multipart/form-data):
```
text: "This is my first post!" (optional)
image: <file> (optional)
```

**Note**: At least one of `text` or `image` is required.

**Success Response** (201):
```json
{
  "message": "Post created successfully",
  "post": {
    "_id": "507f1f77bcf86cd799439011",
    "author": "507f1f77bcf86cd799439012",
    "authorUsername": "john_doe",
    "text": "This is my first post!",
    "image": "/uploads/1234567890.jpg",
    "likes": {
      "count": 0,
      "users": []
    },
    "comments": [],
    "createdAt": "2024-06-01T10:00:00Z"
  }
}
```

**Error Response** (400):
```json
{
  "message": "Post must contain either text or image"
}
```

---

### 2. Get All Posts

Retrieve all posts with pagination.

**Endpoint**: `GET /posts?page=1`

**Query Parameters**:
- `page` (optional): Page number (default: 1)

**Success Response** (200):
```json
{
  "posts": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "author": {
        "_id": "507f1f77bcf86cd799439012",
        "username": "john_doe"
      },
      "authorUsername": "john_doe",
      "text": "This is my post",
      "image": "/uploads/image.jpg",
      "likes": {
        "count": 5,
        "users": ["507f1f77bcf86cd799439013", "507f1f77bcf86cd799439014"]
      },
      "comments": [
        {
          "_id": "507f1f77bcf86cd799439015",
          "author": {
            "_id": "507f1f77bcf86cd799439016",
            "username": "jane_doe"
          },
          "authorUsername": "jane_doe",
          "text": "Nice post!",
          "createdAt": "2024-06-01T11:00:00Z"
        }
      ],
      "createdAt": "2024-06-01T10:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "pages": 3
  }
}
```

---

### 3. Get Single Post

Retrieve a specific post by ID.

**Endpoint**: `GET /posts/:id`

**Path Parameters**:
- `id`: Post ID

**Success Response** (200):
```json
{
  "post": {
    "_id": "507f1f77bcf86cd799439011",
    "author": {
      "_id": "507f1f77bcf86cd799439012",
      "username": "john_doe"
    },
    "authorUsername": "john_doe",
    "text": "This is my post",
    "image": "/uploads/image.jpg",
    "likes": {
      "count": 5,
      "users": [...]
    },
    "comments": [...],
    "createdAt": "2024-06-01T10:00:00Z"
  }
}
```

**Error Response** (404):
```json
{
  "message": "Post not found"
}
```

---

### 4. Like/Unlike Post

Toggle like on a post.

**Endpoint**: `POST /posts/:id/like`

**Headers**: `Authorization: Bearer <token>`

**Path Parameters**:
- `id`: Post ID

**Success Response** (200):
```json
{
  "message": "Post liked",
  "post": {
    "_id": "507f1f77bcf86cd799439011",
    "likes": {
      "count": 1,
      "users": ["507f1f77bcf86cd799439012"]
    },
    ...
  }
}
```

**Note**: Calling this endpoint again will unlike the post.

---

### 5. Add Comment

Add a comment to a post.

**Endpoint**: `POST /posts/:id/comment`

**Headers**: `Authorization: Bearer <token>`

**Path Parameters**:
- `id`: Post ID

**Request Body**:
```json
{
  "text": "Great post!"
}
```

**Success Response** (201):
```json
{
  "message": "Comment added successfully",
  "post": {
    "_id": "507f1f77bcf86cd799439011",
    "comments": [
      {
        "_id": "507f1f77bcf86cd799439015",
        "author": {
          "_id": "507f1f77bcf86cd799439012",
          "username": "john_doe"
        },
        "authorUsername": "john_doe",
        "text": "Great post!",
        "createdAt": "2024-06-01T12:00:00Z"
      }
    ],
    ...
  }
}
```

**Error Response** (400):
```json
{
  "message": "Comment text is required"
}
```

---

### 6. Delete Comment

Delete a comment from a post.

**Endpoint**: `DELETE /posts/:id/comment/:commentId`

**Headers**: `Authorization: Bearer <token>`

**Path Parameters**:
- `id`: Post ID
- `commentId`: Comment ID

**Success Response** (200):
```json
{
  "message": "Comment deleted successfully",
  "post": {
    "_id": "507f1f77bcf86cd799439011",
    "comments": [],
    ...
  }
}
```

**Note**: Only comment author or post author can delete.

**Error Response** (403):
```json
{
  "message": "Not authorized to delete this comment"
}
```

---

### 7. Delete Post

Delete a post permanently.

**Endpoint**: `DELETE /posts/:id`

**Headers**: `Authorization: Bearer <token>`

**Path Parameters**:
- `id`: Post ID

**Success Response** (200):
```json
{
  "message": "Post deleted successfully"
}
```

**Note**: Only post author can delete their own post.

**Error Response** (403):
```json
{
  "message": "Not authorized to delete this post"
}
```

---

## Error Responses

### Common Error Codes

| Code | Message | Meaning |
|------|---------|---------|
| 400 | Bad Request | Invalid input or validation error |
| 401 | Unauthorized | Missing or invalid token |
| 403 | Forbidden | Not authorized to perform action |
| 404 | Not Found | Resource doesn't exist |
| 500 | Server Error | Internal server error |

---

## Example Requests

### Using cURL

**Signup**:
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "password123",
    "passwordConfirm": "password123"
  }'
```

**Create Post with Image**:
```bash
curl -X POST http://localhost:5000/api/posts \
  -H "Authorization: Bearer your_token" \
  -F "text=My new post!" \
  -F "image=@/path/to/image.jpg"
```

### Using JavaScript/Fetch

**Login**:
```javascript
const response = await fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'john@example.com',
    password: 'password123'
  })
});

const data = await response.json();
const token = data.token;
```

**Get Posts**:
```javascript
const response = await fetch('http://localhost:5000/api/posts?page=1');
const data = await response.json();
console.log(data.posts);
```

**Like Post**:
```javascript
const response = await fetch('http://localhost:5000/api/posts/507f1f77bcf86cd799439011/like', {
  method: 'POST',
  headers: { 'Authorization': `Bearer ${token}` }
});

const data = await response.json();
console.log(data.message);
```

---

## Rate Limiting

Currently, the API has no rate limiting. For production, consider adding:
- Max 100 requests per minute
- Max 1000 requests per day
- Different limits for different endpoints

---

## CORS

CORS is enabled for all origins in development. In production, restrict to:
```javascript
cors({
  origin: ['https://your-frontend-url.vercel.app'],
  credentials: true
})
```

---

## Security Notes

1. ✅ Passwords are hashed with bcryptjs
2. ✅ JWTs expire after 30 days
3. ✅ User inputs are validated
4. ✅ File uploads have size limits (5MB)
5. ✅ File types are restricted (images only)

For production, also implement:
- Rate limiting
- HTTPS enforcement
- Input sanitization
- SQL injection prevention (using MongoDB prevents this)
- XSS protection

---

## Testing the API

### Using Postman

1. Create new request
2. Set method (GET, POST, etc.)
3. Enter URL: `http://localhost:5000/api/...`
4. Add Authorization header: `Bearer <token>`
5. Add request body (JSON)
6. Send

### Using REST Client (VS Code Extension)

Create `api.rest` file:
```rest
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

Click "Send Request" to test.

---

## Health Check

**Endpoint**: `GET /api/health`

**Response** (200):
```json
{
  "message": "Server is running"
}
```

Use this to verify backend is running.
