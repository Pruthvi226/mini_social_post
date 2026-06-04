import React, { useEffect, useState } from 'react';
import {
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Box,
  TextField,
  Button,
  IconButton,
  Typography,
  Avatar,
  Divider,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import CommentIcon from '@mui/icons-material/Comment';
import DeleteIcon from '@mui/icons-material/Delete';
import { likePost, addComment, deleteComment, deletePost, getImageUrl } from '../api/api';

const getId = (value) => {
  if (!value) {
    return '';
  }

  return typeof value === 'string' ? value : value._id || value.toString();
};

const PostCard = ({ post, currentUser, onPostUpdated }) => {
  const userLikedPost = post.likes.users.some(user => getId(user) === currentUser?.id);
  const [liked, setLiked] = useState(userLikedPost);
  const [likeCount, setLikeCount] = useState(post.likes.count);
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState(post.comments);
  const [loading, setLoading] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  useEffect(() => {
    setLiked(post.likes.users.some(user => getId(user) === currentUser?.id));
    setLikeCount(post.likes.count);
    setComments(post.comments);
  }, [post, currentUser?.id]);

  const handleLike = async () => {
    try {
      setLoading(true);
      await likePost(post._id);
      setLiked(!liked);
      setLikeCount(liked ? likeCount - 1 : likeCount + 1);
      onPostUpdated();
    } catch (error) {
      console.error('Error liking post:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddComment = async () => {
    if (!commentText.trim()) return;

    try {
      setLoading(true);
      const response = await addComment(post._id, commentText);
      setComments(response.data.post.comments);
      setCommentText('');
      onPostUpdated();
    } catch (error) {
      console.error('Error adding comment:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      setLoading(true);
      const response = await deleteComment(post._id, commentId);
      setComments(response.data.post.comments);
      onPostUpdated();
    } catch (error) {
      console.error('Error deleting comment:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePost = async () => {
    try {
      setLoading(true);
      await deletePost(post._id);
      setDeleteDialogOpen(false);
      onPostUpdated();
    } catch (error) {
      console.error('Error deleting post:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Card sx={{ mb: 2, boxShadow: 2 }}>
      <CardHeader
        avatar={<Avatar>{post.authorUsername[0].toUpperCase()}</Avatar>}
        title={post.authorUsername}
        subheader={formatDate(post.createdAt)}
        action={
          currentUser?.id === getId(post.author) && (
            <IconButton
              size="small"
              color="error"
              onClick={() => setDeleteDialogOpen(true)}
            >
              <DeleteIcon />
            </IconButton>
          )
        }
      />

      <CardContent>
        {post.text && (
          <Typography variant="body1" sx={{ mb: 2 }}>
            {post.text}
          </Typography>
        )}

        {post.image && (
          <Box sx={{ mb: 2 }}>
            <img
              src={getImageUrl(post.image)}
              alt="Post"
              style={{ maxWidth: '100%', borderRadius: '8px' }}
            />
          </Box>
        )}
      </CardContent>

      <CardActions>
        <Button
          size="small"
          onClick={handleLike}
          disabled={loading}
          startIcon={liked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          color={liked ? 'error' : 'inherit'}
        >
          {likeCount} Likes
        </Button>

        <Button
          size="small"
          onClick={() => setShowComments(!showComments)}
          startIcon={<CommentIcon />}
        >
          {comments.length} Comments
        </Button>
      </CardActions>

      <Divider />

      {/* Comments Section */}
      {showComments && (
        <Box sx={{ p: 2 }}>
          <Typography variant="h6" sx={{ mb: 2, fontSize: '0.9rem' }}>
            Comments
          </Typography>

          {comments.map((comment) => (
            <Box key={comment._id} sx={{ mb: 2, p: 1.5, bgcolor: '#f5f5f5', borderRadius: 1 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                    {comment.authorUsername}
                  </Typography>
                  <Typography variant="body2">{comment.text}</Typography>
                  <Typography variant="caption" color="textSecondary">
                    {formatDate(comment.createdAt)}
                  </Typography>
                </Box>
                {currentUser?.id === getId(comment.author) && (
                  <IconButton
                    size="small"
                    color="error"
                    onClick={() => handleDeleteComment(comment._id)}
                  >
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                )}
              </Box>
            </Box>
          ))}

          <Divider sx={{ my: 2 }} />

          <Box sx={{ display: 'flex', gap: 1 }}>
            <TextField
              fullWidth
              size="small"
              placeholder="Add a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              disabled={loading}
            />
            <Button
              variant="contained"
              color="primary"
              onClick={handleAddComment}
              disabled={loading || !commentText.trim()}
            >
              {loading ? <CircularProgress size={24} /> : 'Post'}
            </Button>
          </Box>
        </Box>
      )}

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Delete Post</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to delete this post?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button
            onClick={handleDeletePost}
            color="error"
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} /> : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  );
};

export default PostCard;
