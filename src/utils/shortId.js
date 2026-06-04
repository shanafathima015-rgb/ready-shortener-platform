import { nanoid } from 'nanoid';

/**
 * Generate a unique short ID for URLs
 * @param {number} length - Length of the short ID (default: 7)
 * @returns {string} A random alphanumeric short ID
 */
export const generateShortId = (length = 7) => {
  return nanoid(length);
};
