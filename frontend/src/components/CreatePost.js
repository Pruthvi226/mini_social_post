import React, { useState } from 'react';
import {
  Box,
  Paper,
  TextField,
  Button,
  Alert,
  CircularProgress,
  Typography
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { createPost } from '../api/api';

const CreatePost = ({ onPostCreated }) => {
  const [text, setText] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    if (!text.trim() && !image) {
      setError('Please enter text or select an image');
      setLoading(false);
      return;
    }

    try {
      const formData = new FormData();
      formData.append('text', text);
      if (image) {
        formData.append('image', image);
      }

      await createPost(formData);
      setText('');
      setImage(null);
      setImagePreview(null);
      setSuccess('Post created successfully!');
      onPostCreated();

      setTimeout(() => {
        setSuccess('');
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Error creating post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
        Create a Post
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          multiline
          rows={4}
          placeholder="What's on your mind?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          margin="normal"
          variant="outlined"
        />

        {imagePreview && (
          <Box sx={{ mt: 2, mb: 2, position: 'relative' }}>
            <img
              src={imagePreview}
              alt="Preview"
              style={{ maxWidth: '100%', maxHeight: '300px', borderRadius: '8px' }}
            />
            <Button
              size="small"
              color="error"
              onClick={() => {
                setImage(null);
                setImagePreview(null);
              }}
              sx={{ mt: 1 }}
            >
              Remove Image
            </Button>
          </Box>
        )}

        <Box sx={{ mt: 2, mb: 2 }}>
          <input
            accept="image/*"
            style={{ display: 'none' }}
            id="image-input"
            type="file"
            onChange={handleImageChange}
          />
          <label htmlFor="image-input">
            <Button
              variant="outlined"
              component="span"
              startIcon={<CloudUploadIcon />}
            >
              Choose Image
            </Button>
          </label>
        </Box>

        <Button
          fullWidth
          variant="contained"
          color="primary"
          sx={{ py: 1.2, fontSize: '1rem' }}
          type="submit"
          disabled={loading}
        >
          {loading ? <CircularProgress size={24} /> : 'Post'}
        </Button>
      </form>
    </Paper>
  );
};

export default CreatePost;
