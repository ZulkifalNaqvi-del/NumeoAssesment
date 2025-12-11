import { test, expect } from '@playwright/test';

/**
 * API Tests
 * Tests for API endpoints using Playwright's request context
 * Using JSONPlaceholder as a sample API
 * 
 * @tags @api @regression
 */
const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

test.describe('API Tests - JSONPlaceholder @api', () => {
  test.describe('GET Requests', () => {
    test('should fetch all posts', async ({ request }) => {
      const response = await request.get(`${API_BASE_URL}/posts`);
      
      expect(response.ok()).toBeTruthy();
      expect(response.status()).toBe(200);
      
      const posts = await response.json();
      expect(Array.isArray(posts)).toBe(true);
      expect(posts.length).toBeGreaterThan(0);
    });

    test('should fetch a single post by ID', async ({ request }) => {
      const postId = 1;
      const response = await request.get(`${API_BASE_URL}/posts/${postId}`);
      
      expect(response.ok()).toBeTruthy();
      expect(response.status()).toBe(200);
      
      const post = await response.json();
      expect(post.id).toBe(postId);
      expect(post).toHaveProperty('title');
      expect(post).toHaveProperty('body');
      expect(post).toHaveProperty('userId');
    });

    test('should return 404 for non-existent post', async ({ request }) => {
      const response = await request.get(`${API_BASE_URL}/posts/999999`);
      
      expect(response.status()).toBe(404);
    });

    test('should fetch all users', async ({ request }) => {
      const response = await request.get(`${API_BASE_URL}/users`);
      
      expect(response.ok()).toBeTruthy();
      expect(response.status()).toBe(200);
      
      const users = await response.json();
      expect(Array.isArray(users)).toBe(true);
      expect(users.length).toBe(10);
      
      // Validate user structure
      const firstUser = users[0];
      expect(firstUser).toHaveProperty('id');
      expect(firstUser).toHaveProperty('name');
      expect(firstUser).toHaveProperty('email');
      expect(firstUser).toHaveProperty('address');
    });

    test('should fetch comments for a post', async ({ request }) => {
      const postId = 1;
      const response = await request.get(`${API_BASE_URL}/posts/${postId}/comments`);
      
      expect(response.ok()).toBeTruthy();
      expect(response.status()).toBe(200);
      
      const comments = await response.json();
      expect(Array.isArray(comments)).toBe(true);
      expect(comments.length).toBeGreaterThan(0);
      
      // All comments should belong to the specified post
      comments.forEach((comment: { postId: number }) => {
        expect(comment.postId).toBe(postId);
      });
    });
  });

  test.describe('POST Requests', () => {
    test('should create a new post', async ({ request }) => {
      const newPost = {
        title: 'Test Post Title',
        body: 'This is the body of the test post',
        userId: 1,
      };

      const response = await request.post(`${API_BASE_URL}/posts`, {
        data: newPost,
      });
      
      expect(response.ok()).toBeTruthy();
      expect(response.status()).toBe(201);
      
      const createdPost = await response.json();
      expect(createdPost.title).toBe(newPost.title);
      expect(createdPost.body).toBe(newPost.body);
      expect(createdPost.userId).toBe(newPost.userId);
      expect(createdPost).toHaveProperty('id');
    });

    test('should create a new comment', async ({ request }) => {
      const newComment = {
        postId: 1,
        name: 'Test Comment',
        email: 'test@example.com',
        body: 'This is a test comment body',
      };

      const response = await request.post(`${API_BASE_URL}/comments`, {
        data: newComment,
      });
      
      expect(response.ok()).toBeTruthy();
      expect(response.status()).toBe(201);
      
      const createdComment = await response.json();
      expect(createdComment.name).toBe(newComment.name);
      expect(createdComment.email).toBe(newComment.email);
    });
  });

  test.describe('PUT Requests', () => {
    test('should update a post', async ({ request }) => {
      const postId = 1;
      const updatedPost = {
        id: postId,
        title: 'Updated Title',
        body: 'Updated body content',
        userId: 1,
      };

      const response = await request.put(`${API_BASE_URL}/posts/${postId}`, {
        data: updatedPost,
      });
      
      expect(response.ok()).toBeTruthy();
      expect(response.status()).toBe(200);
      
      const result = await response.json();
      expect(result.title).toBe(updatedPost.title);
      expect(result.body).toBe(updatedPost.body);
    });
  });

  test.describe('PATCH Requests', () => {
    test('should partially update a post', async ({ request }) => {
      const postId = 1;
      const partialUpdate = {
        title: 'Partially Updated Title',
      };

      const response = await request.patch(`${API_BASE_URL}/posts/${postId}`, {
        data: partialUpdate,
      });
      
      expect(response.ok()).toBeTruthy();
      expect(response.status()).toBe(200);
      
      const result = await response.json();
      expect(result.title).toBe(partialUpdate.title);
      expect(result.id).toBe(postId);
    });
  });

  test.describe('DELETE Requests', () => {
    test('should delete a post', async ({ request }) => {
      const postId = 1;
      const response = await request.delete(`${API_BASE_URL}/posts/${postId}`);
      
      expect(response.ok()).toBeTruthy();
      expect(response.status()).toBe(200);
    });
  });

  test.describe('Query Parameters', () => {
    test('should filter posts by userId', async ({ request }) => {
      const userId = 1;
      const response = await request.get(`${API_BASE_URL}/posts?userId=${userId}`);
      
      expect(response.ok()).toBeTruthy();
      expect(response.status()).toBe(200);
      
      const posts = await response.json();
      expect(Array.isArray(posts)).toBe(true);
      
      // All posts should belong to the specified user
      posts.forEach((post: { userId: number }) => {
        expect(post.userId).toBe(userId);
      });
    });
  });

  test.describe('Response Headers', () => {
    test('should return correct content-type header', async ({ request }) => {
      const response = await request.get(`${API_BASE_URL}/posts/1`);
      
      const contentType = response.headers()['content-type'];
      expect(contentType).toContain('application/json');
    });
  });
});

