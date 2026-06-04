import * as urlService from '../services/url.service.js';
import * as analyticsService from '../services/analytics.service.js';
import { generateQRCode, generateQRCodeBuffer } from '../services/qrcode.service.js';
import env from '../config/env.js';
import Url from '../models/Url.js';

/**
 * @desc    Create a new short URL
 * @route   POST /api/urls/shorten
 * @access  Private
 */
export const createShortUrl = async (req, res, next) => {
  try {
    const { url: originalUrl, customAlias, expiresAt, password } = req.body;

    const urlDoc = await urlService.createShortUrl(originalUrl, req.user.id, {
      customAlias,
      expiresAt,
      password,
    });

    res.status(201).json({
      success: true,
      message: 'Short URL created successfully',
      data: {
        id: urlDoc._id,
        originalUrl: urlDoc.originalUrl,
        shortCode: urlDoc.shortCode,
        shortUrl: `${env.BASE_URL}/${urlDoc.shortCode}`,
        customAlias: urlDoc.customAlias,
        expiresAt: urlDoc.expiresAt,
        isPasswordProtected: !!urlDoc.password,
        createdAt: urlDoc.createdAt,
      },
    });
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
    }
    next(error);
  }
};

/**
 * @desc    Get all URLs for authenticated user
 * @route   GET /api/urls
 * @access  Private
 */
export const getUserUrls = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const result = await urlService.getUserUrls(req.user.id, page, limit);

    res.status(200).json({
      success: true,
      data: {
        urls: result.urls.map((u) => ({
          id: u._id,
          originalUrl: u.originalUrl,
          shortCode: u.shortCode,
          shortUrl: `${env.BASE_URL}/${u.shortCode}`,
          customAlias: u.customAlias,
          totalClicks: u.totalClicks,
          isActive: u.isActive,
          expiresAt: u.expiresAt,
          isPasswordProtected: !!u.password,
          createdAt: u.createdAt,
        })),
        pagination: result.pagination,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get a single URL by ID
 * @route   GET /api/urls/:id
 * @access  Private
 */
export const getUrlById = async (req, res, next) => {
  try {
    const url = await Url.findOne({ _id: req.params.id, userId: req.user.id });
    if (!url) {
      return res.status(404).json({
        success: false,
        message: 'URL not found',
      });
    }

    res.status(200).json({
      success: true,
      data: {
        id: url._id,
        originalUrl: url.originalUrl,
        shortCode: url.shortCode,
        shortUrl: `${env.BASE_URL}/${url.shortCode}`,
        customAlias: url.customAlias,
        totalClicks: url.totalClicks,
        isActive: url.isActive,
        expiresAt: url.expiresAt,
        isPasswordProtected: !!url.password,
        createdAt: url.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a URL
 * @route   DELETE /api/urls/:id
 * @access  Private
 */
export const deleteUrl = async (req, res, next) => {
  try {
    await urlService.deleteUrl(req.params.id, req.user.id);

    res.status(200).json({
      success: true,
      message: 'URL deleted successfully',
    });
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
    }
    next(error);
  }
};

/**
 * @desc    Generate QR code for a URL
 * @route   GET /api/urls/:id/qrcode
 * @access  Private
 */
export const getQRCode = async (req, res, next) => {
  try {
    const url = await Url.findOne({ _id: req.params.id, userId: req.user.id });
    if (!url) {
      return res.status(404).json({
        success: false,
        message: 'URL not found',
      });
    }

    // Check if client wants image download
    if (req.query.download === 'true') {
      const buffer = await generateQRCodeBuffer(url.shortCode);
      res.setHeader('Content-Type', 'image/png');
      res.setHeader('Content-Disposition', `attachment; filename="qr-${url.shortCode}.png"`);
      return res.send(buffer);
    }

    const qrDataUrl = await generateQRCode(url.shortCode);

    res.status(200).json({
      success: true,
      data: {
        shortUrl: `${env.BASE_URL}/${url.shortCode}`,
        qrCode: qrDataUrl,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Handle URL redirection
 * @route   GET /:shortCode
 * @access  Public
 */
export const redirectUrl = async (req, res, next) => {
  try {
    const { shortCode } = req.params;
    const url = await urlService.getUrlByShortCode(shortCode);

    // Check if password-protected
    if (url.password) {
      return res.status(401).json({
        success: false,
        message: 'This link is password protected. Use POST /:shortCode/verify with the password.',
        requiresPassword: true,
      });
    }

    // Record click asynchronously (don't await to not block redirect)
    analyticsService.recordClick(url._id, req);

    // Redirect to original URL
    res.redirect(302, url.originalUrl);
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
    }
    next(error);
  }
};

/**
 * @desc    Verify password for a protected link and redirect
 * @route   POST /:shortCode/verify
 * @access  Public
 */
export const verifyAndRedirect = async (req, res, next) => {
  try {
    const { shortCode } = req.params;
    const { password } = req.body;

    if (!password) {
      return res.status(400).json({
        success: false,
        message: 'Password is required',
      });
    }

    const url = await urlService.getUrlByShortCode(shortCode);
    const isValid = await urlService.verifyLinkPassword(url, password);

    if (!isValid) {
      return res.status(401).json({
        success: false,
        message: 'Incorrect password',
      });
    }

    // Record click
    analyticsService.recordClick(url._id, req);

    res.status(200).json({
      success: true,
      message: 'Password verified',
      data: {
        originalUrl: url.originalUrl,
      },
    });
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
    }
    next(error);
  }
};
