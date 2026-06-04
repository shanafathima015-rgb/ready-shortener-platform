import { Router } from 'express';
import { getDashboard } from '../controllers/dashboard.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Dashboard
 *   description: Dashboard summary APIs
 */

/**
 * @swagger
 * /api/dashboard:
 *   get:
 *     summary: Get dashboard summary for authenticated user
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard summary data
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
 *                       example: 25
 *                     totalClicks:
 *                       type: integer
 *                       example: 1500
 *                     topPerformingUrls:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: string
 *                           originalUrl:
 *                             type: string
 *                           shortCode:
 *                             type: string
 *                           totalClicks:
 *                             type: integer
 *                     recentActivity:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           url:
 *                             type: object
 *                           browser:
 *                             type: string
 *                           device:
 *                             type: string
 *                           country:
 *                             type: string
 *                           timestamp:
 *                             type: string
 *       401:
 *         description: Unauthorized
 */
router.get('/', authenticate, getDashboard);

export default router;
