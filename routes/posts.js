import express from 'express';
import { createNewPost, deletePost, getPost, getPosts, updatePost } from '../controllers/postController.js';

const router = express.Router();



// Get all posts
router.get('/', getPosts);

// Get single post
router.get('/:id', getPost);

// Create new post
router.post('/', createNewPost);

// Update post
router.put('/:id', updatePost);

// Delete post
router.delete('/:id', deletePost);

export default router;