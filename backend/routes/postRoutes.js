const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const auth = require('../middleware/auth');
const {
  createPost,
  getAllPosts,
  getPostById,
  likePost,
  addComment,
  deleteComment,
  deletePost
} = require('../controllers/postController');

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// POST /api/posts - Create a new post
router.post('/', auth, upload.single('image'), createPost);

// GET /api/posts - Get all posts
router.get('/', getAllPosts);

// GET /api/posts/:id - Get a single post
router.get('/:id', getPostById);

// POST /api/posts/:id/like - Like a post
router.post('/:id/like', auth, likePost);

// POST /api/posts/:id/comment - Add comment
router.post('/:id/comment', auth, addComment);

// DELETE /api/posts/:id/comment/:commentId - Delete comment
router.delete('/:id/comment/:commentId', auth, deleteComment);

// DELETE /api/posts/:id - Delete post
router.delete('/:id', auth, deletePost);

module.exports = router;
