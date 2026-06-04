import QRCode from 'qrcode';
import env from '../config/env.js';

/**
 * Generate a QR code image (as a data URL) for a short URL
 * @param {string} shortCode - The short code of the URL
 * @returns {Promise<string>} Base64 data URL of the QR code PNG
 */
export const generateQRCode = async (shortCode) => {
  const url = `${env.BASE_URL}/${shortCode}`;
  const qrDataUrl = await QRCode.toDataURL(url, {
    width: 400,
    margin: 2,
    color: {
      dark: '#000000',
      light: '#FFFFFF',
    },
    errorCorrectionLevel: 'H',
  });
  return qrDataUrl;
};

/**
 * Generate a QR code as a buffer (for direct download)
 * @param {string} shortCode - The short code of the URL
 * @returns {Promise<Buffer>} PNG buffer of the QR code
 */
export const generateQRCodeBuffer = async (shortCode) => {
  const url = `${env.BASE_URL}/${shortCode}`;
  const buffer = await QRCode.toBuffer(url, {
    width: 400,
    margin: 2,
    errorCorrectionLevel: 'H',
  });
  return buffer;
};
