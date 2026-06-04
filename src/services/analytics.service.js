import Click from '../models/Click.js';
import Url from '../models/Url.js';
import UAParser from 'ua-parser-js';
import geoip from 'geoip-lite';

/**
 * Record a click event for a URL
 * Parses user-agent, IP, referrer, and geolocation data
 * @param {string} urlId - The URL document ID
 * @param {object} req - Express request object
 */
export const recordClick = async (urlId, req) => {
  try {
    // Parse user-agent
    const ua = new UAParser(req.headers['user-agent']);
    const browser = ua.getBrowser().name || 'unknown';
    const os = ua.getOS().name || 'unknown';
    const device = ua.getDevice().type || 'desktop';

    // Get IP address
    const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
               req.connection?.remoteAddress ||
               req.ip ||
               'unknown';

    // Geolocation lookup
    const geo = geoip.lookup(ip);
    const country = geo?.country || 'unknown';
    const city = geo?.city || 'unknown';

    // Referrer
    const referrer = req.headers.referer || req.headers.referrer || 'direct';

    // Save click record
    await Click.create({
      urlId,
      ip,
      referrer,
      browser,
      os,
      device,
      country,
      city,
    });

    // Increment total clicks on the URL
    await Url.findByIdAndUpdate(urlId, { $inc: { totalClicks: 1 } });
  } catch (error) {
    // Log but don't block the redirect
    console.error('Error recording click:', error.message);
  }
};

/**
 * Get detailed analytics for a specific URL
 * @param {string} urlId - The URL document ID
 * @returns {Promise<object>} Analytics data
 */
export const getUrlAnalytics = async (urlId) => {
  const [
    totalClicks,
    uniqueVisitors,
    referrerStats,
    browserStats,
    deviceStats,
    countryStats,
    osStats,
    clicksOverTime,
  ] = await Promise.all([
    // Total clicks
    Click.countDocuments({ urlId }),

    // Unique visitors (distinct IPs)
    Click.distinct('ip', { urlId }).then((ips) => ips.length),

    // Referrer breakdown
    Click.aggregate([
      { $match: { urlId: (await Url.findById(urlId))._id } },
      { $group: { _id: '$referrer', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
    ]),

    // Browser breakdown
    Click.aggregate([
      { $match: { urlId: (await Url.findById(urlId))._id } },
      { $group: { _id: '$browser', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]),

    // Device breakdown
    Click.aggregate([
      { $match: { urlId: (await Url.findById(urlId))._id } },
      { $group: { _id: '$device', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]),

    // Country breakdown
    Click.aggregate([
      { $match: { urlId: (await Url.findById(urlId))._id } },
      { $group: { _id: '$country', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
    ]),

    // OS breakdown
    Click.aggregate([
      { $match: { urlId: (await Url.findById(urlId))._id } },
      { $group: { _id: '$os', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]),

    // Clicks over the last 7 days
    Click.aggregate([
      {
        $match: {
          urlId: (await Url.findById(urlId))._id,
          timestamp: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
        },
      },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$timestamp' } },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]),
  ]);

  return {
    totalClicks,
    uniqueVisitors,
    referrers: referrerStats.map((r) => ({ source: r._id, count: r.count })),
    browsers: browserStats.map((b) => ({ name: b._id, count: b.count })),
    devices: deviceStats.map((d) => ({ type: d._id, count: d.count })),
    countries: countryStats.map((c) => ({ name: c._id, count: c.count })),
    operatingSystems: osStats.map((o) => ({ name: o._id, count: o.count })),
    clicksOverTime: clicksOverTime.map((c) => ({ date: c._id, count: c.count })),
  };
};

/**
 * Get overview analytics for all URLs owned by a user
 * @param {string} userId - The user's ID
 * @returns {Promise<object>} Overview analytics
 */
export const getOverviewAnalytics = async (userId) => {
  // Get all URL IDs for this user
  const userUrls = await Url.find({ userId }).select('_id');
  const urlIds = userUrls.map((u) => u._id);

  if (urlIds.length === 0) {
    return {
      totalUrls: 0,
      totalClicks: 0,
      uniqueVisitors: 0,
      topReferrers: [],
      topBrowsers: [],
      topCountries: [],
    };
  }

  const [totalClicks, uniqueVisitors, topReferrers, topBrowsers, topCountries] =
    await Promise.all([
      Click.countDocuments({ urlId: { $in: urlIds } }),
      Click.distinct('ip', { urlId: { $in: urlIds } }).then((ips) => ips.length),
      Click.aggregate([
        { $match: { urlId: { $in: urlIds } } },
        { $group: { _id: '$referrer', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 5 },
      ]),
      Click.aggregate([
        { $match: { urlId: { $in: urlIds } } },
        { $group: { _id: '$browser', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 5 },
      ]),
      Click.aggregate([
        { $match: { urlId: { $in: urlIds } } },
        { $group: { _id: '$country', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 5 },
      ]),
    ]);

  return {
    totalUrls: urlIds.length,
    totalClicks,
    uniqueVisitors,
    topReferrers: topReferrers.map((r) => ({ source: r._id, count: r.count })),
    topBrowsers: topBrowsers.map((b) => ({ name: b._id, count: b.count })),
    topCountries: topCountries.map((c) => ({ name: c._id, count: c.count })),
  };
};
