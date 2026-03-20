import React, { useState } from 'react';
import { BRAND_COLORS, BRAND_FONTS } from '../brandConfig';

const styles = {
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
  subtitle: {
    fontSize: '13px',
    color: BRAND_COLORS.textSecondary,
    margin: '4px 0 0',
  },
  body: {
    flex: 1,
    padding: '16px 20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    overflow: 'auto',
  },
  label: {
    fontSize: '12px',
    fontWeight: 600,
    color: BRAND_COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  textarea: {
    flex: 1,
    minHeight: '200px',
    padding: '14px',
    border: `1px solid ${BRAND_COLORS.border}`,
    borderRadius: '8px',
    fontSize: '14px',
    fontFamily: BRAND_FONTS.body,
    color: BRAND_COLORS.textPrimary,
    resize: 'none',
    outline: 'none',
    lineHeight: 1.6,
  },
  apiKeyInput: {
    padding: '10px 14px',
    border: `1px solid ${BRAND_COLORS.border}`,
    borderRadius: '8px',
    fontSize: '13px',
    fontFamily: BRAND_FONTS.body,
    color: BRAND_COLORS.textPrimary,
    outline: 'none',
  },
  footer: {
    padding: '16px 20px',
    borderTop: `1px solid ${BRAND_COLORS.border}`,
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  generateBtn: {
    padding: '12px 24px',
    backgroundColor: BRAND_COLORS.primary,
    color: BRAND_COLORS.textOnPrimary,
    border: 'none',
    borderRadius: '8px',
    fontSize: '15px',
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: BRAND_FONTS.body,
    transition: 'opacity 0.15s',
  },
  demoBtn: {
    padding: '10px 24px',
    backgroundColor: 'transparent',
    color: BRAND_COLORS.primary,
    border: `1px solid ${BRAND_COLORS.primary}`,
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: BRAND_FONTS.body,
  },
  error: {
    padding: '10px 14px',
    backgroundColor: '#FEF2F2',
    color: BRAND_COLORS.error,
    borderRadius: '6px',
    fontSize: '13px',
  },
};

export default function ContentInput({ onGenerate, onDemo, isLoading, error }) {
  const [content, setContent] = useState('');
  const [apiKey, setApiKey] = useState('');

  const handleGenerate = () => {
    onGenerate(content, apiKey);
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Content Input</h2>
        <p style={styles.subtitle}>Paste your deal context, product info, or talking points</p>
      </div>

      <div style={styles.body}>
        <label style={styles.label}>API Key</label>
        <input
          type="password"
          style={styles.apiKeyInput}
          placeholder="sk-ant-... (Anthropic API key)"
          value={apiKey}
          onChange={e => setApiKey(e.target.value)}
        />

        <label style={styles.label}>Your Content</label>
        <textarea
          style={styles.textarea}
          placeholder={`Paste your content here...\n\nExample:\nWe're pitching Acme Corp on our brand protection platform. They're a $500M e-commerce company struggling with counterfeit products on Amazon and eBay. Key pain points: 10,000+ fake listings per month, $20M estimated revenue loss. Our solution detected 95% of fakes in a pilot. Main contact is VP of Brand, Sarah Chen.`}
          value={content}
          onChange={e => setContent(e.target.value)}
        />
      </div>

      <div style={styles.footer}>
        {error && <div style={styles.error}>{error}</div>}
        <button
          style={{
            ...styles.generateBtn,
            opacity: isLoading ? 0.6 : 1,
            cursor: isLoading ? 'not-allowed' : 'pointer',
          }}
          onClick={handleGenerate}
          disabled={isLoading}
        >
          {isLoading ? 'Generating...' : 'Generate Deck'}
        </button>
        <button style={styles.demoBtn} onClick={onDemo} disabled={isLoading}>
          Load Demo Deck
        </button>
      </div>
    </div>
  );
}
