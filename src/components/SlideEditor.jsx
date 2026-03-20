import React from 'react';
import { BRAND_COLORS, BRAND_FONTS } from '../brandConfig';
import { TEMPLATE_REGISTRY, getTemplateLabel } from '../templates/templateRegistry';

const s = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    fontFamily: BRAND_FONTS.body,
  },
  header: {
    padding: '20px 20px 12px',
    borderBottom: `1px solid ${BRAND_COLORS.border}`,
  },
  title: {
    fontSize: '18px',
    fontWeight: 700,
    color: BRAND_COLORS.textPrimary,
    margin: 0,
  },
  body: {
    flex: 1,
    padding: '16px 20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    overflow: 'auto',
  },
  fieldGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  label: {
    fontSize: '12px',
    fontWeight: 600,
    color: BRAND_COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  input: {
    padding: '8px 12px',
    border: `1px solid ${BRAND_COLORS.border}`,
    borderRadius: '6px',
    fontSize: '14px',
    fontFamily: BRAND_FONTS.body,
    color: BRAND_COLORS.textPrimary,
    outline: 'none',
  },
  textarea: {
    padding: '8px 12px',
    border: `1px solid ${BRAND_COLORS.border}`,
    borderRadius: '6px',
    fontSize: '14px',
    fontFamily: BRAND_FONTS.body,
    color: BRAND_COLORS.textPrimary,
    outline: 'none',
    resize: 'vertical',
    minHeight: '60px',
  },
  select: {
    padding: '8px 12px',
    border: `1px solid ${BRAND_COLORS.border}`,
    borderRadius: '6px',
    fontSize: '14px',
    fontFamily: BRAND_FONTS.body,
    color: BRAND_COLORS.textPrimary,
    outline: 'none',
    backgroundColor: '#fff',
  },
  bulletRow: {
    display: 'flex',
    gap: '6px',
    alignItems: 'center',
  },
  bulletInput: {
    flex: 1,
    padding: '6px 10px',
    border: `1px solid ${BRAND_COLORS.border}`,
    borderRadius: '6px',
    fontSize: '13px',
    fontFamily: BRAND_FONTS.body,
    color: BRAND_COLORS.textPrimary,
    outline: 'none',
  },
  smallBtn: {
    padding: '4px 10px',
    border: `1px solid ${BRAND_COLORS.border}`,
    borderRadius: '4px',
    fontSize: '12px',
    cursor: 'pointer',
    background: '#fff',
    color: BRAND_COLORS.textSecondary,
    fontFamily: BRAND_FONTS.body,
  },
  deleteBtn: {
    padding: '4px 10px',
    border: 'none',
    borderRadius: '4px',
    fontSize: '12px',
    cursor: 'pointer',
    background: BRAND_COLORS.error,
    color: '#fff',
    fontFamily: BRAND_FONTS.body,
  },
  empty: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: BRAND_COLORS.textSecondary,
    fontSize: '14px',
  },
};

export default function SlideEditor({ slide, onUpdate, onDelete }) {
  if (!slide) {
    return (
      <div style={s.container}>
        <div style={s.header}>
          <h2 style={s.title}>Slide Editor</h2>
        </div>
        <div style={s.empty}>Select a slide to edit</div>
      </div>
    );
  }

  const update = (field, value) => {
    onUpdate(slide.id, { ...slide, [field]: value });
  };

  const updateBullet = (index, value) => {
    const newBullets = [...slide.bullets];
    newBullets[index] = value;
    update('bullets', newBullets);
  };

  const addBullet = () => {
    update('bullets', [...slide.bullets, '']);
  };

  const removeBullet = (index) => {
    update('bullets', slide.bullets.filter((_, i) => i !== index));
  };

  const template = TEMPLATE_REGISTRY.find(t => t.templateType === slide.templateType);
  const zones = template?.contentZones || {};

  return (
    <div style={s.container}>
      <div style={s.header}>
        <h2 style={s.title}>Slide Editor</h2>
      </div>
      <div style={s.body}>
        {/* Template type selector */}
        <div style={s.fieldGroup}>
          <label style={s.label}>Slide Type</label>
          <select
            style={s.select}
            value={slide.templateType}
            onChange={e => update('templateType', e.target.value)}
          >
            {TEMPLATE_REGISTRY.map(t => (
              <option key={t.templateType} value={t.templateType}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        {/* Eyebrow */}
        {zones.eyebrow && (
          <div style={s.fieldGroup}>
            <label style={s.label}>Eyebrow</label>
            <input
              style={s.input}
              value={slide.eyebrow}
              onChange={e => update('eyebrow', e.target.value)}
              placeholder={zones.eyebrow.placeholder}
            />
          </div>
        )}

        {/* Title */}
        {zones.title && (
          <div style={s.fieldGroup}>
            <label style={s.label}>Title</label>
            <input
              style={s.input}
              value={slide.title}
              onChange={e => update('title', e.target.value)}
              placeholder={zones.title.placeholder}
            />
          </div>
        )}

        {/* Body */}
        {(zones.body || zones.subtitle) && (
          <div style={s.fieldGroup}>
            <label style={s.label}>Body Text</label>
            <textarea
              style={s.textarea}
              value={slide.bodyText}
              onChange={e => update('bodyText', e.target.value)}
              placeholder={(zones.body || zones.subtitle)?.placeholder}
            />
          </div>
        )}

        {/* Bullets */}
        {zones.bullets && (
          <div style={s.fieldGroup}>
            <label style={s.label}>Bullet Points</label>
            {slide.bullets.map((b, i) => (
              <div key={i} style={s.bulletRow}>
                <input
                  style={s.bulletInput}
                  value={b}
                  onChange={e => updateBullet(i, e.target.value)}
                  placeholder={`Point ${i + 1}`}
                />
                <button style={s.smallBtn} onClick={() => removeBullet(i)}>×</button>
              </div>
            ))}
            <button style={s.smallBtn} onClick={addBullet}>+ Add bullet</button>
          </div>
        )}

        {/* Stat */}
        {zones.stat && (
          <>
            <div style={s.fieldGroup}>
              <label style={s.label}>Stat / Metric</label>
              <input
                style={s.input}
                value={slide.stat}
                onChange={e => update('stat', e.target.value)}
                placeholder={zones.stat.placeholder}
              />
            </div>
            <div style={s.fieldGroup}>
              <label style={s.label}>Stat Caption</label>
              <input
                style={s.input}
                value={slide.statCaption}
                onChange={e => update('statCaption', e.target.value)}
                placeholder={zones.stat.captionPlaceholder}
              />
            </div>
          </>
        )}

        {/* Quote */}
        {zones.quote && (
          <>
            <div style={s.fieldGroup}>
              <label style={s.label}>Quote</label>
              <textarea
                style={s.textarea}
                value={slide.quote}
                onChange={e => update('quote', e.target.value)}
                placeholder={zones.quote.placeholder}
              />
            </div>
            {zones.attribution && (
              <div style={s.fieldGroup}>
                <label style={s.label}>Attribution</label>
                <input
                  style={s.input}
                  value={slide.attribution}
                  onChange={e => update('attribution', e.target.value)}
                  placeholder={zones.attribution.placeholder}
                />
              </div>
            )}
          </>
        )}

        {/* Speaker Notes */}
        <div style={s.fieldGroup}>
          <label style={s.label}>Speaker Notes</label>
          <textarea
            style={s.textarea}
            value={slide.speakerNotes}
            onChange={e => update('speakerNotes', e.target.value)}
            placeholder="Talking points for the presenter..."
          />
        </div>

        {/* Delete */}
        <button style={s.deleteBtn} onClick={() => onDelete(slide.id)}>
          Delete This Slide
        </button>
      </div>
    </div>
  );
}
