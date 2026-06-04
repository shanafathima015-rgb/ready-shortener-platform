import { Router } from 'express';
import { getUrlAnalytics, getOverviewAnalytics } from '../controllers/analytics.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { validateUrlId } from '../middleware/validate.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Analytics
 *   description: URL analytics and statistics
 */

/**
 * @swagger
 * /api/analytics/overview:
 *   get:
 *     summary: Get overview analytics for all user URLs
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Overview analytics data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *                   properties:
 *                     totalUrls:
 *                       type: integer
 *                     totalClicks:
 *                       type: integer
 *                     uniqueVisitors:
 *                       type: integer
 *                     topReferrers:
 *                       type: array
 *                     topBrowsers:
 *                       type: array
 *                     topCountries:
 *                       type: array
 */
router.get('/overview', authenticate, getOverviewAnalytics);

/**
 * @swagger
 * /api/analytics/{id}:
 *   get:
 *     summary: Get detailed analytics for a specific URL
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: URL document ID
 *     responses:
 *       200:
 *         description: Detailed analytics data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *                   properties:
 *                     url:
 *                       type: object
 *                     analytics:
 *                       type: object
 *                       properties:
 *                         totalClicks:
 *                           type: integer
 *                         uniqueVisitors:
 *                           type: integer
 *                         referrers:
 *                           type: array
 *                         browsers:
 *                           type: array
 *                         devices:
 *                           type: array
 *                         countries:
 *                           type: array
 *                         clicksOverTime:
 *                           type: array
 *       404:
 *         description: URL not found
 */
router.get('/:id', authenticate, validateUrlId, getUrlAnalytics);

export default router;
