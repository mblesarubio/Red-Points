import React, { useState, useCallback } from 'react';
import ContentInput from './components/ContentInput';
import SlidePreview from './components/SlidePreview';
import SlideEditor from './components/SlideEditor';
import DeckCarousel from './components/DeckCarousel';
import { generateDeck, generateDemoDeck } from './api/generateDeck';
import { exportToPptx } from './api/exportPptx';
import { BRAND_COLORS, BRAND_FONTS, BRAND_EFFECTS } from './brandConfig';
import { TEMPLATE_REGISTRY } from './templates/templateRegistry';

const globalStyles = `
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    font-family: '${BRAND_FONTS.body}', -apple-system, BlinkMacSystemFont, sans-serif;
    background: ${BRAND_COLORS.surface};
    color: ${BRAND_COLORS.textPrimary};
    -webkit-font-smoothing: antialiased;
  }
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: ${BRAND_COLORS.border}; border-radius: 3px; }
`;

const layout = {
  app: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    overflow: 'hidden',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 24px',
    height: '56px',
    backgroundColor: BRAND_COLORS.textPrimary,
    color: BRAND_COLORS.textOnDark,
    flexShrink: 0,
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  logo: {
    fontSize: '16px',
    fontWeight: 700,
    letterSpacing: '0.03em',
    fontFamily: BRAND_FONTS.heading,
  },
  logoAccent: {
    color: BRAND_COLORS.accent,
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  exportBtn: {
    padding: '8px 20px',
    backgroundColor: BRAND_COLORS.secondary,
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    fontSize: '13px',
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: BRAND_FONTS.body,
  },
  addSlideBtn: {
    padding: '8px 16px',
    backgroundColor: 'transparent',
    color: BRAND_COLORS.textOnDark,
    border: `1px solid rgba(255,255,255,0.3)`,
    borderRadius: '6px',
    fontSize: '13px',
    fontWeight: 500,
    cursor: 'pointer',
    fontFamily: BRAND_FONTS.body,
  },
  main: {
    flex: 1,
    display: 'flex',
    overflow: 'hidden',
  },
  leftPanel: {
    width: '300px',
    borderRight: `1px solid ${BRAND_COLORS.border}`,
    backgroundColor: '#fff',
    overflow: 'auto',
    flexShrink: 0,
  },
  centerPanel: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  slideArea: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '32px',
    overflow: 'auto',
    backgroundColor: BRAND_COLORS.surface,
  },
  thumbnailStrip: {
    height: '110px',
    borderTop: `1px solid ${BRAND_COLORS.border}`,
    backgroundColor: '#fff',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '0 16px',
    overflow: 'auto',
    flexShrink: 0,
  },
  rightPanel: {
    width: '300px',
    borderLeft: `1px solid ${BRAND_COLORS.border}`,
    backgroundColor: '#fff',
    overflow: 'auto',
    flexShrink: 0,
  },
  emptyState: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '16px',
    color: BRAND_COLORS.textSecondary,
    fontSize: '15px',
  },
  slideCount: {
    fontSize: '12px',
    color: 'rgba(255,255,255,0.6)',
    fontFamily: BRAND_FONTS.body,
  },
};

function arrayMove(arr, from, to) {
  const result = [...arr];
  const [removed] = result.splice(from, 1);
  result.splice(to, 0, removed);
  return result;
}

export default function App() {
  const [slides, setSlides] = useState([]);
  const [activeSlideId, setActiveSlideId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [mode, setMode] = useState('input'); // 'input' or 'editor'

  const activeSlide = slides.find(s => s.id === activeSlideId) || null;

  const handleGenerate = useCallback(async (content, apiKey) => {
    setIsLoading(true);
    setError('');
    try {
      const newSlides = await generateDeck(content, apiKey);
      setSlides(newSlides);
      setActiveSlideId(newSlides[0]?.id || null);
      setMode('editor');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleDemo = useCallback(() => {
    const demoSlides = generateDemoDeck();
    setSlides(demoSlides);
    setActiveSlideId(demoSlides[0]?.id || null);
    setMode('editor');
  }, []);

  const handleUpdateSlide = useCallback((id, updated) => {
    setSlides(prev => prev.map(s => (s.id === id ? updated : s)));
  }, []);

  const handleDeleteSlide = useCallback((id) => {
    setSlides(prev => {
      const newSlides = prev.filter(s => s.id !== id);
      if (activeSlideId === id) {
        setActiveSlideId(newSlides[0]?.id || null);
      }
      if (newSlides.length === 0) setMode('input');
      return newSlides;
    });
  }, [activeSlideId]);

  const handleReorder = useCallback((oldIndex, newIndex) => {
    setSlides(prev => arrayMove(prev, oldIndex, newIndex));
  }, []);

  const handleAddSlide = useCallback(() => {
    const newSlide = {
      id: `slide-${Date.now()}`,
      templateType: 'solution-overview',
      title: '',
      eyebrow: '',
      bodyText: '',
      bullets: [],
      speakerNotes: '',
      stat: '', statCaption: '', quote: '', attribution: '', columns: [], metrics: [],
    };
    setSlides(prev => [...prev, newSlide]);
    setActiveSlideId(newSlide.id);
  }, []);

  const handleExport = useCallback(async () => {
    if (slides.length === 0) return;
    try {
      await exportToPptx(slides, 'presentation.pptx');
    } catch (err) {
      alert('Export failed: ' + err.message);
    }
  }, [slides]);

  const handleBackToInput = useCallback(() => {
    setMode('input');
  }, []);

  if (mode === 'input') {
    return (
      <>
        <style>{globalStyles}</style>
        <div style={layout.app}>
          <div style={layout.header}>
            <div style={layout.headerLeft}>
              <span style={layout.logo}>
                <span style={layout.logoAccent}>RED</span> POINTS
              </span>
              <span style={{ fontSize: '13px', opacity: 0.6, marginLeft: '8px' }}>
                Slide Deck Builder
              </span>
            </div>
          </div>
          <div style={layout.main}>
            <div style={{
              maxWidth: '600px',
              width: '100%',
              margin: '0 auto',
              height: '100%',
            }}>
              <ContentInput
                onGenerate={handleGenerate}
                onDemo={handleDemo}
                isLoading={isLoading}
                error={error}
              />
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{globalStyles}</style>
      <div style={layout.app}>
        {/* Header */}
        <div style={layout.header}>
          <div style={layout.headerLeft}>
            <span style={layout.logo}>
              <span style={layout.logoAccent}>RED</span> POINTS
            </span>
            <span style={layout.slideCount}>
              {slides.length} slide{slides.length !== 1 ? 's' : ''}
            </span>
          </div>
          <div style={layout.headerRight}>
            <button style={layout.addSlideBtn} onClick={handleBackToInput}>
              ← New Deck
            </button>
            <button style={layout.addSlideBtn} onClick={handleAddSlide}>
              + Add Slide
            </button>
            <button style={layout.exportBtn} onClick={handleExport}>
              Export to PPTX
            </button>
          </div>
        </div>

        {/* Main */}
        <div style={layout.main}>
          {/* Left: Carousel */}
          <div style={layout.leftPanel}>
            <DeckCarousel
              slides={slides}
              activeSlideId={activeSlideId}
              onSelect={setActiveSlideId}
              onReorder={handleReorder}
            />
          </div>

          {/* Center: Preview */}
          <div style={layout.centerPanel}>
            <div style={layout.slideArea}>
              {activeSlide ? (
                <SlidePreview slide={activeSlide} scale={1} isActive={false} />
              ) : (
                <div style={layout.emptyState}>
                  <p>Select a slide to preview</p>
                </div>
              )}
            </div>

            {/* Bottom thumbnail strip */}
            <div style={layout.thumbnailStrip}>
              {slides.map((slide) => (
                <div key={slide.id} style={{ flexShrink: 0 }}>
                  <SlidePreview
                    slide={slide}
                    scale={0.15}
                    isActive={slide.id === activeSlideId}
                    onClick={() => setActiveSlideId(slide.id)}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right: Editor */}
          <div style={layout.rightPanel}>
            <SlideEditor
              slide={activeSlide}
              onUpdate={handleUpdateSlide}
              onDelete={handleDeleteSlide}
            />
          </div>
        </div>
      </div>
    </>
  );
}
