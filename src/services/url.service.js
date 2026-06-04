import Url from '../models/Url.js';
import { generateShortId } from '../utils/shortId.js';
import { ConflictError, NotFoundError, GoneError } from '../utils/errors.js';
import bcrypt from 'bcryptjs';

/**
 * Create a new short URL
 * @param {string} originalUrl - The original long URL
 * @param {string} userId - The authenticated user's ID
 * @param {object} options - Optional: customAlias, expiresAt, password
 * @returns {Promise<object>} The created URL document
 */
export const createShortUrl = async (originalUrl, userId, options = {}) => {
  const { customAlias, expiresAt, password } = options;

  // If custom alias is provided, check for conflicts
  let shortCode;
  if (customAlias) {
    const existing = await Url.findOne({ shortCode: customAlias });
    if (existing) {
      throw new ConflictError(`Custom alias "${customAlias}" is already taken`);
    }
    shortCode = customAlias;
  } else {
    // Generate unique short code with collision detection
    let isUnique = false;
    while (!isUnique) {
      shortCode = generateShortId();
      const existing = await Url.findOne({ shortCode });
      if (!existing) isUnique = true;
    }
  }

  // Hash link password if provided (bonus feature)
  let hashedPassword = null;
  if (password) {
    const salt = await bcrypt.genSalt(10);
    hashedPassword = await bcrypt.hash(password, salt);
  }

  const url = await Url.create({
    originalUrl,
    shortCode,
    customAlias: customAlias || null,
    userId,
    expiresAt: expiresAt || null,
    password: hashedPassword,
  });

  return url;
};

/**
 * Get a URL by its short code (for redirection)
 * @param {string} shortCode - The short code to look up
 * @returns {Promise<object>} The URL document
 */
export const getUrlByShortCode = async (shortCode) => {
  const url = await Url.findOne({ shortCode, isActive: true });

  if (!url) {
    throw new NotFoundError('Short URL not found');
  }

  // Check expiration (bonus feature)
  if (url.expiresAt && new Date(url.expiresAt) < new Date()) {
    url.isActive = false;
    await url.save();
    throw new GoneError('This short URL has expired');
  }

  return url;
};

/**
 * Get all URLs for a specific user
 * @param {string} userId - The user's ID
 * @param {number} page - Page number (default: 1)
 * @param {number} limit - Results per page (default: 10)
 * @returns {Promise<object>} Paginated URL results
 */
export const getUserUrls = async (userId, page = 1, limit = 10) => {
  const skip = (page - 1) * limit;

  const [urls, total] = await Promise.all([
    Url.find({ userId }).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Url.countDocuments({ userId }),
  ]);

  return {
    urls,
    pagination: {
      current: page,
      pages: Math.ceil(total / limit),
      total,
    },
  };
};

/**
 * Delete a URL (soft delete by setting isActive to false)
 * @param {string} urlId - The URL document ID
 * @param {string} userId - The authenticated user's ID
 * @returns {Promise<object>} The deleted URL document
 */
export const deleteUrl = async (urlId, userId) => {
  const url = await Url.findOne({ _id: urlId, userId });
  if (!url) {
    throw new NotFoundError('URL not found or you do not have permission to delete it');
  }

  url.isActive = false;
  await url.save();
  return url;
};

/**
 * Verify password for a password-protected link
 * @param {object} url - The URL document
 * @param {string} password - The password to verify
 * @returns {Promise<boolean>}
 */
export const verifyLinkPassword = async (url, password) => {
  if (!url.password) return true;
  return bcrypt.compare(password, url.password);
};
