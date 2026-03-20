import PptxGenJS from 'pptxgenjs';
import { BRAND_COLORS, BRAND_FONTS, BRAND_TYPOGRAPHY, SLIDE_DIMENSIONS } from '../brandConfig';
import { getTemplateByType } from '../templates/templateRegistry';

/**
 * Convert hex color to PPTX-compatible format (no #)
 */
function hexToRgb(hex) {
  return hex.replace('#', '');
}

/**
 * Convert px fontSize to points for PPTX
 */
function pxToPt(pxStr) {
  const px = parseInt(pxStr, 10);
  return Math.round(px * 0.75); // approximate px to pt
}

/**
 * Convert percentage position to inches (based on 10" x 5.625" slide)
 */
function pctToInches(pct, dimension) {
  const totalInches = dimension === 'w' ? 10 : 5.625;
  return (pct / 100) * totalInches;
}

/**
 * Export a deck of slides to a PPTX file
 */
export async function exportToPptx(slides, filename = 'presentation.pptx') {
  const pptx = new PptxGenJS();

  pptx.defineLayout({
    name: 'CUSTOM_16x9',
    width: 10,
    height: 5.625,
  });
  pptx.layout = 'CUSTOM_16x9';

  // Set default font
  pptx.theme = { headFontFace: BRAND_FONTS.heading, bodyFontFace: BRAND_FONTS.body };

  for (const slideData of slides) {
    const template = getTemplateByType(slideData.templateType);
    if (!template) continue;

    const pptxSlide = pptx.addSlide();

    // Set background
    pptxSlide.background = { color: hexToRgb(template.backgroundColor) };

    // Add speaker notes
    if (slideData.speakerNotes) {
      pptxSlide.addNotes(slideData.speakerNotes);
    }

    const zones = template.contentZones;

    // Render each zone
    if (zones.eyebrow) {
      const text = slideData.eyebrow || zones.eyebrow.placeholder || '';
      if (text) {
        pptxSlide.addText(text, {
          x: pctToInches(zones.eyebrow.x, 'w'),
          y: pctToInches(zones.eyebrow.y, 'h'),
          w: pctToInches(zones.eyebrow.width, 'w'),
          h: 0.4,
          fontSize: pxToPt(zones.eyebrow.style.fontSize),
          fontFace: BRAND_FONTS.heading,
          bold: zones.eyebrow.style.fontWeight >= 600,
          color: hexToRgb(zones.eyebrow.style.color),
          charSpacing: 3,
        });
      }
    }

    if (zones.title) {
      const text = slideData.title || zones.title.placeholder || '';
      if (text) {
        pptxSlide.addText(text, {
          x: pctToInches(zones.title.x, 'w'),
          y: pctToInches(zones.title.y, 'h'),
          w: pctToInches(zones.title.width, 'w'),
          h: pctToInches(zones.title.height, 'h'),
          fontSize: pxToPt(zones.title.style.fontSize),
          fontFace: BRAND_FONTS.heading,
          bold: zones.title.style.fontWeight >= 600,
          color: hexToRgb(zones.title.style.color),
          valign: 'top',
        });
      }
    }

    if (zones.subtitle) {
      const text = slideData.bodyText || zones.subtitle.placeholder || '';
      if (text) {
        pptxSlide.addText(text, {
          x: pctToInches(zones.subtitle.x, 'w'),
          y: pctToInches(zones.subtitle.y, 'h'),
          w: pctToInches(zones.subtitle.width, 'w'),
          h: pctToInches(zones.subtitle.height, 'h'),
          fontSize: pxToPt(zones.subtitle.style.fontSize),
          fontFace: BRAND_FONTS.body,
          color: hexToRgb(zones.subtitle.style.color),
          valign: 'top',
        });
      }
    }

    if (zones.body) {
      const text = slideData.bodyText || zones.body.placeholder || '';
      if (text) {
        pptxSlide.addText(text, {
          x: pctToInches(zones.body.x, 'w'),
          y: pctToInches(zones.body.y, 'h'),
          w: pctToInches(zones.body.width, 'w'),
          h: pctToInches(zones.body.height, 'h'),
          fontSize: pxToPt(zones.body.style.fontSize),
          fontFace: BRAND_FONTS.body,
          color: hexToRgb(zones.body.style.color),
          valign: 'top',
        });
      }
    }

    if (zones.bullets) {
      const bullets = slideData.bullets.length > 0
        ? slideData.bullets
        : (zones.bullets.placeholder || []);
      if (bullets.length > 0) {
        const textObjects = bullets.map(b => ({
          text: b,
          options: {
            fontSize: pxToPt(zones.bullets.style.fontSize),
            fontFace: BRAND_FONTS.body,
            color: hexToRgb(zones.bullets.style.color),
            bullet: zones.bullets.numbered
              ? { type: 'number' }
              : { code: '2022', color: hexToRgb(zones.bullets.bulletColor || BRAND_COLORS.primary) },
            paraSpaceAfter: 6,
          },
        }));
        pptxSlide.addText(textObjects, {
          x: pctToInches(zones.bullets.x, 'w'),
          y: pctToInches(zones.bullets.y, 'h'),
          w: pctToInches(zones.bullets.width, 'w'),
          h: pctToInches(zones.bullets.height, 'h'),
          valign: 'top',
        });
      }
    }

    if (zones.stat) {
      const statText = slideData.stat || zones.stat.placeholder || '';
      const captionText = slideData.statCaption || zones.stat.captionPlaceholder || '';
      if (statText) {
        pptxSlide.addText([
          {
            text: statText,
            options: {
              fontSize: pxToPt(zones.stat.style.fontSize),
              fontFace: BRAND_FONTS.heading,
              bold: true,
              color: hexToRgb(zones.stat.style.color),
              breakType: 'none',
            },
          },
          ...(captionText ? [{
            text: '\n' + captionText,
            options: {
              fontSize: pxToPt(zones.stat.captionStyle?.fontSize || '14px'),
              fontFace: BRAND_FONTS.body,
              color: hexToRgb(zones.stat.captionStyle?.color || BRAND_COLORS.textSecondary),
            },
          }] : []),
        ], {
          x: pctToInches(zones.stat.x, 'w'),
          y: pctToInches(zones.stat.y, 'h'),
          w: pctToInches(zones.stat.width, 'w'),
          h: pctToInches(zones.stat.height, 'h'),
          valign: 'middle',
          align: 'center',
        });
      }
    }

    if (zones.quote) {
      const text = slideData.quote || zones.quote.placeholder || '';
      if (text) {
        pptxSlide.addText(text, {
          x: pctToInches(zones.quote.x, 'w'),
          y: pctToInches(zones.quote.y, 'h'),
          w: pctToInches(zones.quote.width, 'w'),
          h: pctToInches(zones.quote.height, 'h'),
          fontSize: pxToPt(zones.quote.style.fontSize),
          fontFace: BRAND_FONTS.body,
          italic: true,
          color: hexToRgb(zones.quote.style.color),
          valign: 'middle',
        });
      }
    }

    if (zones.attribution) {
      const text = slideData.attribution || zones.attribution.placeholder || '';
      if (text) {
        pptxSlide.addText(text, {
          x: pctToInches(zones.attribution.x, 'w'),
          y: pctToInches(zones.attribution.y, 'h'),
          w: pctToInches(zones.attribution.width, 'w'),
          h: 0.5,
          fontSize: pxToPt(zones.attribution.style.fontSize),
          fontFace: BRAND_FONTS.body,
          color: hexToRgb(zones.attribution.style.color),
        });
      }
    }

    // Columns (features, pricing)
    if (zones.columns) {
      const cols = slideData.columns.length > 0
        ? slideData.columns
        : (zones.columns.placeholder || []);
      const count = zones.columns.count || 3;
      const gapPct = zones.columns.gap || 3;
      const totalW = zones.columns.width;
      const colW = (totalW - gapPct * (count - 1)) / count;

      cols.slice(0, count).forEach((col, i) => {
        const colX = zones.columns.x + i * (colW + gapPct);
        const startY = zones.columns.y;

        // Card background
        pptxSlide.addShape('rect', {
          x: pctToInches(colX, 'w'),
          y: pctToInches(startY, 'h'),
          w: pctToInches(colW, 'w'),
          h: pctToInches(zones.columns.height, 'h'),
          fill: { color: hexToRgb(zones.columns.cardBackground || BRAND_COLORS.background) },
          rectRadius: 0.1,
          line: zones.columns.highlightIndex === i
            ? { color: hexToRgb(zones.columns.highlightBorder || BRAND_COLORS.primary), width: 2 }
            : { color: hexToRgb(BRAND_COLORS.border), width: 0.5 },
        });

        // Column title
        if (col.title) {
          pptxSlide.addText(col.title, {
            x: pctToInches(colX + 1.5, 'w'),
            y: pctToInches(startY + 3, 'h'),
            w: pctToInches(colW - 3, 'w'),
            h: 0.4,
            fontSize: pxToPt(zones.columns.titleStyle?.fontSize || '20px'),
            fontFace: BRAND_FONTS.heading,
            bold: true,
            color: hexToRgb(zones.columns.titleStyle?.color || BRAND_COLORS.primary),
          });
        }

        // Column price
        if (col.price && zones.columns.priceStyle) {
          pptxSlide.addText(col.price, {
            x: pctToInches(colX + 1.5, 'w'),
            y: pctToInches(startY + 12, 'h'),
            w: pctToInches(colW - 3, 'w'),
            h: 0.5,
            fontSize: pxToPt(zones.columns.priceStyle.fontSize || '36px'),
            fontFace: BRAND_FONTS.heading,
            bold: true,
            color: hexToRgb(zones.columns.priceStyle.color || BRAND_COLORS.primary),
          });
        }

        // Column body
        if (col.body) {
          const bodyY = col.price ? startY + 25 : startY + 15;
          pptxSlide.addText(col.body, {
            x: pctToInches(colX + 1.5, 'w'),
            y: pctToInches(bodyY, 'h'),
            w: pctToInches(colW - 3, 'w'),
            h: pctToInches(zones.columns.height - 30, 'h'),
            fontSize: pxToPt(zones.columns.bodyStyle?.fontSize || '16px'),
            fontFace: BRAND_FONTS.body,
            color: hexToRgb(zones.columns.bodyStyle?.color || BRAND_COLORS.textSecondary),
            valign: 'top',
          });
        }
      });
    }

    // Metrics (ROI)
    if (zones.metrics) {
      const mets = slideData.metrics.length > 0
        ? slideData.metrics
        : (zones.metrics.placeholder || []);
      const count = zones.metrics.count || 3;
      const gapPct = zones.metrics.gap || 3;
      const totalW = zones.metrics.width;
      const colW = (totalW - gapPct * (count - 1)) / count;

      mets.slice(0, count).forEach((m, i) => {
        const colX = zones.metrics.x + i * (colW + gapPct);

        pptxSlide.addText([
          {
            text: m.value,
            options: {
              fontSize: pxToPt(zones.metrics.statStyle?.fontSize || '48px'),
              fontFace: BRAND_FONTS.heading,
              bold: true,
              color: hexToRgb(zones.metrics.statStyle?.color || BRAND_COLORS.primary),
              breakType: 'none',
            },
          },
          {
            text: '\n' + m.label,
            options: {
              fontSize: pxToPt(zones.metrics.labelStyle?.fontSize || '16px'),
              fontFace: BRAND_FONTS.body,
              color: hexToRgb(zones.metrics.labelStyle?.color || BRAND_COLORS.textSecondary),
            },
          },
        ], {
          x: pctToInches(colX, 'w'),
          y: pctToInches(zones.metrics.y, 'h'),
          w: pctToInches(colW, 'w'),
          h: pctToInches(zones.metrics.height, 'h'),
          align: 'center',
          valign: 'middle',
        });
      });
    }

    // Logo text
    if (zones.logo) {
      pptxSlide.addText('RED POINTS', {
        x: pctToInches(zones.logo.x, 'w'),
        y: pctToInches(zones.logo.y, 'h'),
        w: pctToInches(zones.logo.width, 'w'),
        h: 0.35,
        fontSize: 14,
        fontFace: BRAND_FONTS.heading,
        bold: true,
        color: hexToRgb(template.textColor || BRAND_COLORS.textOnDark),
      });
    }
  }

  await pptx.writeFile({ fileName: filename });
}
