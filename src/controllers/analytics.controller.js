import * as analyticsService from '../services/analytics.service.js';
import Url from '../models/Url.js';

/**
 * @desc    Get analytics for a specific URL
 * @route   GET /api/analytics/:id
 * @access  Private
 */
export const getUrlAnalytics = async (req, res, next) => {
  try {
    // Verify ownership
    const url = await Url.findOne({ _id: req.params.id, userId: req.user.id });
    if (!url) {
      return res.status(404).json({
        success: false,
        message: 'URL not found or you do not have permission to view its analytics',
      });
    }

    const analytics = await analyticsService.getUrlAnalytics(url._id);

    res.status(200).json({
      success: true,
      data: {
        url: {
          id: url._id,
          originalUrl: url.originalUrl,
          shortCode: url.shortCode,
          createdAt: url.createdAt,
        },
        analytics,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get overview analytics for all user URLs
 * @route   GET /api/analytics/overview
 * @access  Private
 */
export const getOverviewAnalytics = async (req, res, next) => {
  try {
    const overview = await analyticsService.getOverviewAnalytics(req.user.id);

    res.status(200).json({
      success: true,
      data: overview,
    });
  } catch (error) {
    next(error);
  }
};
