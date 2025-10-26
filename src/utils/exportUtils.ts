// Export Utilities

import RNFS from 'react-native-fs';
import Share from 'react-native-share';
import { Design, ExportOptions } from '../types';
import { DPI_MAP } from './constants';

/**
 * Export design as PNG
 */
export const exportAsPNG = async (
  design: Design,
  options: ExportOptions
): Promise<string> => {
  try {
    // In production, this would render the canvas to an image
    // For now, return a placeholder path
    const fileName = `${design.name.replace(/[^a-z0-9]/gi, '_')}.png`;
    const filePath = `${RNFS.DocumentDirectoryPath}/exports/${fileName}`;

    // Create exports directory if it doesn't exist
    await RNFS.mkdir(`${RNFS.DocumentDirectoryPath}/exports`);

    // Here you would:
    // 1. Create a Skia canvas with the design dimensions
    // 2. Render all layers
    // 3. Save to file
    // 4. Return the file path

    return filePath;
  } catch (error) {
    console.error('PNG export error:', error);
    throw new Error('Failed to export as PNG');
  }
};

/**
 * Export design as PDF
 */
export const exportAsPDF = async (
  design: Design,
  options: ExportOptions
): Promise<string> => {
  try {
    const fileName = `${design.name.replace(/[^a-z0-9]/gi, '_')}.pdf`;
    const filePath = `${RNFS.DocumentDirectoryPath}/exports/${fileName}`;

    await RNFS.mkdir(`${RNFS.DocumentDirectoryPath}/exports`);

    // PDF generation logic would go here

    return filePath;
  } catch (error) {
    console.error('PDF export error:', error);
    throw new Error('Failed to export as PDF');
  }
};

/**
 * Export design as SVG
 */
export const exportAsSVG = async (
  design: Design,
  options: ExportOptions
): Promise<string> => {
  try {
    const fileName = `${design.name.replace(/[^a-z0-9]/gi, '_')}.svg`;
    const filePath = `${RNFS.DocumentDirectoryPath}/exports/${fileName}`;

    await RNFS.mkdir(`${RNFS.DocumentDirectoryPath}/exports`);

    // SVG generation logic would go here

    return filePath;
  } catch (error) {
    console.error('SVG export error:', error);
    throw new Error('Failed to export as SVG');
  }
};

/**
 * Share exported file
 */
export const shareFile = async (filePath: string): Promise<void> => {
  try {
    await Share.open({
      url: `file://${filePath}`,
      type: 'image/png', // Adjust based on file type
    });
  } catch (error) {
    console.error('Share error:', error);
    throw new Error('Failed to share file');
  }
};

/**
 * Calculate pixel dimensions from mm
 */
export const mmToPixels = (
  mm: number,
  dpi: number
): number => {
  const inches = mm / 25.4;
  return Math.round(inches * dpi);
};

/**
 * Get DPI from quality setting
 */
export const getDPI = (quality: keyof typeof DPI_MAP): number => {
  return DPI_MAP[quality];
};
