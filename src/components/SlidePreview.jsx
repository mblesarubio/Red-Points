import React from 'react';
import { BRAND_COLORS, BRAND_FONTS, BRAND_TYPOGRAPHY, SLIDE_DIMENSIONS } from '../brandConfig';
import { getTemplateByType } from '../templates/templateRegistry';

function renderBullets(bullets, style, bulletColor, numbered) {
  if (!bullets || bullets.length === 0) return null;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {bullets.map((b, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
          <span style={{ color: bulletColor || BRAND_COLORS.primary, fontWeight: 700, minWidth: '18px' }}>
            {numbered ? `${i + 1}.` : '•'}
          </span>
          <span style={{ ...style, margin: 0 }}>{b}</span>
        </div>
      ))}
    </div>
  );
}

function renderColumns(columns, zone) {
  if (!columns || columns.length === 0) {
    columns = zone.placeholder || [];
  }
  const count = zone.count || 3;
  const gap = zone.gap || 3;
  const colWidth = (100 - gap * (count - 1)) / count;

  return (
    <div style={{ display: 'flex', gap: `${gap}%`, width: '100%', height: '100%' }}>
      {columns.slice(0, count).map((col, i) => (
        <div
          key={i}
          style={{
            flex: `0 0 ${colWidth}%`,
            backgroundColor: zone.cardBackground || BRAND_COLORS.background,
            borderRadius: zone.cardRadius || '8px',
            padding: '20px 16px',
            border: zone.highlightIndex === i ? `2px solid ${zone.highlightBorder || BRAND_COLORS.primary}` : '1px solid ' + BRAND_COLORS.border,
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <div style={zone.titleStyle}>{col.title}</div>
          {col.price && <div style={zone.priceStyle}>{col.price}</div>}
          <div style={zone.bodyStyle}>{col.body}</div>
        </div>
      ))}
    </div>
  );
}

function renderMetrics(metrics, zone) {
  if (!metrics || metrics.length === 0) {
    metrics = zone.placeholder || [];
  }
  const count = zone.count || 3;
  const gap = zone.gap || 3;
  const colWidth = (100 - gap * (count - 1)) / count;

  return (
    <div style={{ display: 'flex', gap: `${gap}%`, width: '100%', textAlign: 'center' }}>
      {metrics.slice(0, count).map((m, i) => (
        <div key={i} style={{ flex: `0 0 ${colWidth}%` }}>
          <div style={zone.statStyle}>{m.value}</div>
          <div style={{ ...zone.labelStyle, marginTop: '8px' }}>{m.label}</div>
        </div>
      ))}
    </div>
  );
}

export default function SlidePreview({ slide, scale = 1, onClick, isActive }) {
  const template = getTemplateByType(slide.templateType);
  if (!template) return null;

  const zones = template.contentZones;
  const w = SLIDE_DIMENSIONS.width;
  const h = SLIDE_DIMENSIONS.height;

  const containerStyle = {
    width: w * scale,
    height: h * scale,
    backgroundColor: template.backgroundColor,
    position: 'relative',
    overflow: 'hidden',
    borderRadius: '4px',
    boxShadow: isActive ? `0 0 0 3px ${BRAND_COLORS.primary}` : '0 1px 4px rgba(0,0,0,0.12)',
    cursor: onClick ? 'pointer' : 'default',
    flexShrink: 0,
    fontFamily: BRAND_FONTS.body,
  };

  const zoneStyle = (zone) => ({
    position: 'absolute',
    left: `${zone.x}%`,
    top: `${zone.y}%`,
    width: `${zone.width}%`,
    height: `${zone.height}%`,
    overflow: 'hidden',
  });

  return (
    <div style={containerStyle} onClick={onClick}>
      {/* Eyebrow */}
      {zones.eyebrow && (
        <div style={zoneStyle(zones.eyebrow)}>
          <div style={zones.eyebrow.style}>
            {slide.eyebrow || zones.eyebrow.placeholder}
          </div>
        </div>
      )}

      {/* Title */}
      {zones.title && (
        <div style={zoneStyle(zones.title)}>
          <div style={zones.title.style}>
            {slide.title || zones.title.placeholder}
          </div>
        </div>
      )}

      {/* Subtitle */}
      {zones.subtitle && (
        <div style={zoneStyle(zones.subtitle)}>
          <div style={zones.subtitle.style}>
            {slide.bodyText || zones.subtitle.placeholder}
          </div>
        </div>
      )}

      {/* Body */}
      {zones.body && (
        <div style={zoneStyle(zones.body)}>
          <div style={zones.body.style}>
            {slide.bodyText || zones.body.placeholder}
          </div>
        </div>
      )}

      {/* Bullets */}
      {zones.bullets && (
        <div style={zoneStyle(zones.bullets)}>
          {renderBullets(
            slide.bullets.length > 0 ? slide.bullets : zones.bullets.placeholder,
            zones.bullets.style,
            zones.bullets.bulletColor,
            zones.bullets.numbered
          )}
        </div>
      )}

      {/* Stat (problem-challenge) */}
      {zones.stat && (
        <div style={zoneStyle(zones.stat)}>
          <div style={zones.stat.style}>
            {slide.stat || zones.stat.placeholder}
          </div>
          {zones.stat.captionStyle && (
            <div style={{ ...zones.stat.captionStyle, marginTop: '8px' }}>
              {slide.statCaption || zones.stat.captionPlaceholder}
            </div>
          )}
        </div>
      )}

      {/* Quote */}
      {zones.quote && (
        <div style={zoneStyle(zones.quote)}>
          <div style={zones.quote.style}>
            {slide.quote || zones.quote.placeholder}
          </div>
        </div>
      )}

      {/* Attribution */}
      {zones.attribution && (
        <div style={zoneStyle(zones.attribution)}>
          <div style={zones.attribution.style}>
            {slide.attribution || zones.attribution.placeholder}
          </div>
        </div>
      )}

      {/* Columns (features, pricing) */}
      {zones.columns && (
        <div style={zoneStyle(zones.columns)}>
          {renderColumns(
            slide.columns.length > 0 ? slide.columns : zones.columns.placeholder,
            zones.columns
          )}
        </div>
      )}

      {/* Metrics (ROI) */}
      {zones.metrics && (
        <div style={zoneStyle(zones.metrics)}>
          {renderMetrics(
            slide.metrics.length > 0 ? slide.metrics : zones.metrics.placeholder,
            zones.metrics
          )}
        </div>
      )}

      {/* Logo placeholder */}
      {zones.logo && (
        <div style={{
          position: 'absolute',
          left: `${zones.logo.x}%`,
          top: `${zones.logo.y}%`,
          width: `${zones.logo.width}%`,
          height: `${zones.logo.height}%`,
          display: 'flex',
          alignItems: 'center',
        }}>
          <svg viewBox="0 0 120 30" style={{ width: '100%', height: '100%', opacity: 0.8 }}>
            <text
              x="0"
              y="22"
              fill={template.textColor || BRAND_COLORS.textOnDark}
              fontSize="18"
              fontWeight="700"
              fontFamily={BRAND_FONTS.heading}
            >
              RED POINTS
            </text>
          </svg>
        </div>
      )}
    </div>
  );
}
