import Url from '../models/Url.js';
import Click from '../models/Click.js';

/**
 * @desc    Get dashboard summary for authenticated user
 * @route   GET /api/dashboard
 * @access  Private
 */
export const getDashboard = async (req, res, next) => {
  try {
    const userId = req.user.id;

    // Get all URL IDs for this user
    const userUrls = await Url.find({ userId }).select('_id');
    const urlIds = userUrls.map((u) => u._id);

    // Run all queries in parallel
    const [totalUrls, totalClicks, topPerformingUrls, recentActivity] =
      await Promise.all([
        // Total URLs
        Url.countDocuments({ userId }),

        // Total clicks across all URLs
        urlIds.length > 0
          ? Click.countDocuments({ urlId: { $in: urlIds } })
          : 0,

        // Top 5 performing URLs by clicks
        Url.find({ userId })
          .sort({ totalClicks: -1 })
          .limit(5)
          .select('originalUrl shortCode totalClicks createdAt'),

        // Recent 10 click activities
        urlIds.length > 0
          ? Click.find({ urlId: { $in: urlIds } })
              .sort({ timestamp: -1 })
              .limit(10)
              .populate('urlId', 'shortCode originalUrl')
              .select('browser device country referrer timestamp')
          : [],
      ]);

    res.status(200).json({
      success: true,
      data: {
        totalUrls,
        totalClicks,
        topPerformingUrls: topPerformingUrls.map((u) => ({
          id: u._id,
          originalUrl: u.originalUrl,
          shortCode: u.shortCode,
          totalClicks: u.totalClicks,
          createdAt: u.createdAt,
        })),
        recentActivity: recentActivity.map((click) => ({
          url: click.urlId
            ? {
                shortCode: click.urlId.shortCode,
                originalUrl: click.urlId.originalUrl,
              }
            : null,
          browser: click.browser,
          device: click.device,
          country: click.country,
          referrer: click.referrer,
          timestamp: click.timestamp,
        })),
      },
    });
  } catch (error) {
    next(error);
  }
};
