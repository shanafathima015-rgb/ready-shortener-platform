import { Router } from 'express';
import {
  createShortUrl,
  getUserUrls,
  getUrlById,
  deleteUrl,
  getQRCode,
  redirectUrl,
  verifyAndRedirect,
} from '../controllers/url.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { validateUrl, validateUrlId } from '../middleware/validate.js';
import { urlCreationLimiter } from '../middleware/rateLimiter.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: URLs
 *   description: URL shortening and management
 */

/**
 * @swagger
 * /api/urls/shorten:
 *   post:
 *     summary: Create a new short URL
 *     tags: [URLs]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - url
 *             properties:
 *               url:
 *                 type: string
 *                 example: https://example.com/very-long-url
 *               customAlias:
 *                 type: string
 *                 example: my-link
 *               expiresAt:
 *                 type: string
 *                 format: date-time
 *                 example: 2025-12-31T23:59:59Z
 *               password:
 *                 type: string
 *                 example: secret123
 *     responses:
 *       201:
 *         description: Short URL created
 *       400:
 *         description: Validation error
 *       409:
 *         description: Custom alias already taken
 */
router.post('/shorten', authenticate, urlCreationLimiter, validateUrl, createShortUrl);

/**
 * @swagger
 * /api/urls:
 *   get:
 *     summary: Get all URLs for authenticated user
 *     tags: [URLs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *     responses:
 *       200:
 *         description: List of user URLs
 */
router.get('/', authenticate, getUserUrls);

/**
 * @swagger
 * /api/urls/{id}:
 *   get:
 *     summary: Get a specific URL by ID
 *     tags: [URLs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: URL details
 *       404:
 *         description: URL not found
 */
router.get('/:id', authenticate, validateUrlId, getUrlById);

/**
 * @swagger
 * /api/urls/{id}:
 *   delete:
 *     summary: Delete a URL
 *     tags: [URLs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: URL deleted
 *       404:
 *         description: URL not found
 */
router.delete('/:id', authenticate, validateUrlId, deleteUrl);

/**
 * @swagger
 * /api/urls/{id}/qrcode:
 *   get:
 *     summary: Generate QR code for a URL
 *     tags: [URLs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *       - in: query
 *         name: download
 *         schema:
 *           type: boolean
 *           default: false
 *         description: Set to true to download QR code as PNG
 *     responses:
 *       200:
 *         description: QR code generated
 *       404:
 *         description: URL not found
 */
router.get('/:id/qrcode', authenticate, validateUrlId, getQRCode);

export default router;
