#!/usr/bin/env python3
"""
Brand Extraction Script for AI Slide Deck Builder
===================================================
Reads brand-guidelines.pdf and template-slides.pdf to extract:
- Color palette (hex codes, named roles)
- Typography (font names, weights, sizes)
- Spacing and layout rules
- Slide template layouts with content zones

Outputs:
- src/brandConfig.js  — brand tokens as JS constants
- src/templates/templateRegistry.js — structured slide template definitions
"""

import json
import os
import re
import sys

def check_dependencies():
    """Check and install required packages."""
    missing = []
    try:
        import pdfplumber
    except ImportError:
        missing.append('pdfplumber')
    try:
        import fitz  # pymupdf
    except ImportError:
        missing.append('pymupdf')

    if missing:
        print(f"Installing missing packages: {', '.join(missing)}")
        import subprocess
        subprocess.check_call([sys.executable, '-m', 'pip', 'install'] + missing)
        print("Packages installed successfully.\n")


def extract_brand_guidelines(pdf_path):
    """Extract brand tokens from brand-guidelines.pdf."""
    import pdfplumber

    colors = {}
    fonts = set()
    font_sizes = set()
    raw_text = ""

    with pdfplumber.open(pdf_path) as pdf:
        for page in pdf.pages:
            text = page.extract_text() or ""
            raw_text += text + "\n"

            # Extract hex color codes
            hex_matches = re.findall(r'#([0-9A-Fa-f]{6})\b', text)
            for h in hex_matches:
                colors[f"#{h.upper()}"] = True

            # Extract RGB values
            rgb_matches = re.findall(r'rgb\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)', text, re.IGNORECASE)
            for r, g, b in rgb_matches:
                hex_val = f"#{int(r):02X}{int(g):02X}{int(b):02X}"
                colors[hex_val] = True

            # Extract font information from page chars
            if page.chars:
                for char in page.chars:
                    if char.get('fontname'):
                        fonts.add(char['fontname'])
                    if char.get('size'):
                        font_sizes.add(round(float(char['size']), 1))

    # Try to identify color roles from context
    color_roles = identify_color_roles(raw_text, list(colors.keys()))

    return {
        'colors': list(colors.keys()),
        'color_roles': color_roles,
        'fonts': list(fonts),
        'font_sizes': sorted(list(font_sizes)),
        'raw_text': raw_text
    }


def identify_color_roles(text, colors):
    """Try to map colors to roles (primary, secondary, accent, etc.)."""
    roles = {}
    role_keywords = {
        'primary': ['primary', 'main', 'brand'],
        'secondary': ['secondary'],
        'accent': ['accent', 'highlight', 'cta'],
        'background': ['background', 'bg', 'surface'],
        'text': ['text', 'body', 'copy'],
        'heading': ['heading', 'title', 'header'],
        'success': ['success', 'green'],
        'warning': ['warning', 'yellow', 'orange'],
        'error': ['error', 'red', 'danger'],
    }

    text_lower = text.lower()
    for role, keywords in role_keywords.items():
        for keyword in keywords:
            # Look for patterns like "Primary: #FF0000" or "primary color #FF0000"
            for color in colors:
                pattern = rf'{keyword}[^#]*{re.escape(color)}'
                if re.search(pattern, text_lower):
                    roles[role] = color
                    break
            if role in roles:
                break

    return roles


def extract_template_slides(pdf_path):
    """Extract slide layouts from template-slides.pdf using PyMuPDF."""
    import fitz

    templates = []
    doc = fitz.open(pdf_path)

    for page_num in range(len(doc)):
        page = doc[page_num]

        # Get page dimensions
        rect = page.rect
        width, height = rect.width, rect.height

        # Extract text blocks with positions
        text_blocks = page.get_text("dict")["blocks"]

        content_zones = []
        bg_color = "#FFFFFF"

        # Analyze drawings for background
        drawings = page.get_drawings()
        if drawings:
            # First large rectangle is likely background
            for d in drawings:
                if d.get('fill') and d.get('rect'):
                    r = d['rect']
                    area = (r[2] - r[0]) * (r[3] - r[1])
                    if area > (width * height * 0.5):
                        fill = d['fill']
                        if isinstance(fill, (list, tuple)) and len(fill) >= 3:
                            bg_color = f"#{int(fill[0]*255):02X}{int(fill[1]*255):02X}{int(fill[2]*255):02X}"

        # Analyze text blocks for content zones
        for block in text_blocks:
            if block['type'] == 0:  # Text block
                bbox = block['bbox']
                lines = block.get('lines', [])

                max_font_size = 0
                font_name = ""
                text_content = ""

                for line in lines:
                    for span in line.get('spans', []):
                        text_content += span.get('text', '') + " "
                        size = span.get('size', 0)
                        if size > max_font_size:
                            max_font_size = size
                            font_name = span.get('font', '')

                text_content = text_content.strip()
                if not text_content:
                    continue

                # Classify zone type based on font size and position
                zone_type = classify_zone(max_font_size, bbox, width, height, text_content)

                content_zones.append({
                    'type': zone_type,
                    'x': round(bbox[0] / width * 100, 1),
                    'y': round(bbox[1] / height * 100, 1),
                    'width': round((bbox[2] - bbox[0]) / width * 100, 1),
                    'height': round((bbox[3] - bbox[1]) / height * 100, 1),
                    'fontSize': round(max_font_size, 1),
                    'fontName': font_name,
                    'sampleText': text_content[:100]
                })

            elif block['type'] == 1:  # Image block
                bbox = block['bbox']
                content_zones.append({
                    'type': 'image',
                    'x': round(bbox[0] / width * 100, 1),
                    'y': round(bbox[1] / height * 100, 1),
                    'width': round((bbox[2] - bbox[0]) / width * 100, 1),
                    'height': round((bbox[3] - bbox[1]) / height * 100, 1),
                })

        # Determine template type from content
        template_type = infer_template_type(content_zones, page_num)

        templates.append({
            'pageNumber': page_num + 1,
            'templateType': template_type,
            'backgroundColor': bg_color,
            'width': width,
            'height': height,
            'contentZones': content_zones
        })

    doc.close()
    return templates


def classify_zone(font_size, bbox, page_w, page_h, text):
    """Classify a text zone based on its properties."""
    relative_y = bbox[1] / page_h
    relative_size = font_size / 20  # normalize

    if font_size >= 28:
        return 'title'
    elif font_size >= 20:
        return 'subtitle' if relative_y < 0.4 else 'heading'
    elif font_size >= 14:
        if '•' in text or '–' in text or text.startswith('-'):
            return 'bullets'
        return 'body'
    elif font_size >= 10:
        if relative_y < 0.15:
            return 'eyebrow'
        return 'caption'
    else:
        return 'footnote'


def infer_template_type(zones, page_num):
    """Infer what type of slide template this is."""
    zone_types = [z['type'] for z in zones]
    has_title = 'title' in zone_types
    has_body = 'body' in zone_types
    has_bullets = 'bullets' in zone_types
    has_image = 'image' in zone_types
    has_subtitle = 'subtitle' in zone_types

    # Check sample text for clues
    all_text = ' '.join(z.get('sampleText', '') for z in zones).lower()

    if page_num == 0:
        return 'title-hero'
    elif any(w in all_text for w in ['agenda', 'contents', 'overview']):
        return 'agenda'
    elif any(w in all_text for w in ['problem', 'challenge', 'pain']):
        return 'problem-challenge'
    elif any(w in all_text for w in ['solution', 'approach']):
        return 'solution-overview'
    elif any(w in all_text for w in ['feature', 'capability']):
        return 'product-features'
    elif any(w in all_text for w in ['quote', 'testimonial', 'customer']):
        return 'social-proof'
    elif any(w in all_text for w in ['roi', 'value', 'metric', 'result']):
        return 'roi-business-value'
    elif any(w in all_text for w in ['pricing', 'package', 'plan', 'tier']):
        return 'pricing-packaging'
    elif any(w in all_text for w in ['next step', 'action', 'cta']):
        return 'next-steps-cta'
    elif any(w in all_text for w in ['thank', 'contact', 'question']):
        return 'thank-you'
    elif has_title and not has_body and has_subtitle:
        return 'section-divider'
    elif has_title and has_bullets:
        return 'content-bullets'
    elif has_title and has_image:
        return 'content-image'
    else:
        return f'custom-{page_num + 1}'


def generate_brand_config(brand_data, output_path):
    """Generate src/brandConfig.js from extracted brand data."""
    roles = brand_data.get('color_roles', {})
    colors = brand_data.get('colors', [])
    fonts = brand_data.get('fonts', [])
    sizes = brand_data.get('font_sizes', [])

    # Use extracted values or smart defaults
    primary = roles.get('primary', colors[0] if colors else '#6B2D8B')
    secondary = roles.get('secondary', colors[1] if len(colors) > 1 else '#E8542F')
    accent = roles.get('accent', colors[2] if len(colors) > 2 else '#F5A623')

    js_content = f"""// Auto-generated from brand-guidelines.pdf — DO NOT EDIT MANUALLY
// Re-run extract_brand.py to regenerate

export const BRAND_COLORS = {{
  primary: '{primary}',
  secondary: '{secondary}',
  accent: '{accent}',
  background: '{roles.get("background", "#FFFFFF")}',
  surface: '{roles.get("background", "#F7F7F8")}',
  textPrimary: '{roles.get("text", "#1A1A2E")}',
  textSecondary: '{roles.get("heading", "#4A4A68")}',
  textOnDark: '#FFFFFF',
  textOnPrimary: '#FFFFFF',
  success: '{roles.get("success", "#28A745")}',
  warning: '{roles.get("warning", "#FFC107")}',
  error: '{roles.get("error", "#DC3545")}',
  border: '#E0E0E8',
  // All extracted hex colors from PDF
  palette: {json.dumps(colors, indent=4)},
}};

export const BRAND_FONTS = {{
  heading: '{fonts[0] if fonts else "Inter"}',
  body: '{fonts[1] if len(fonts) > 1 else fonts[0] if fonts else "Inter"}',
  mono: 'JetBrains Mono, monospace',
  // All extracted font names from PDF
  extracted: {json.dumps(fonts, indent=4)},
}};

export const BRAND_TYPOGRAPHY = {{
  heroTitle: {{ fontSize: '48px', fontWeight: 700, lineHeight: 1.1 }},
  slideTitle: {{ fontSize: '36px', fontWeight: 700, lineHeight: 1.2 }},
  subtitle: {{ fontSize: '24px', fontWeight: 500, lineHeight: 1.3 }},
  eyebrow: {{ fontSize: '14px', fontWeight: 600, lineHeight: 1.4, textTransform: 'uppercase', letterSpacing: '0.05em' }},
  body: {{ fontSize: '18px', fontWeight: 400, lineHeight: 1.6 }},
  bodySmall: {{ fontSize: '16px', fontWeight: 400, lineHeight: 1.5 }},
  caption: {{ fontSize: '14px', fontWeight: 400, lineHeight: 1.4 }},
  bullet: {{ fontSize: '18px', fontWeight: 400, lineHeight: 1.8 }},
  quote: {{ fontSize: '24px', fontWeight: 400, lineHeight: 1.5, fontStyle: 'italic' }},
  stat: {{ fontSize: '48px', fontWeight: 700, lineHeight: 1.1 }},
}};

export const BRAND_SPACING = {{
  slideMargin: '60px',
  sectionGap: '40px',
  elementGap: '24px',
  textGap: '16px',
  tightGap: '8px',
}};

export const BRAND_EFFECTS = {{
  borderRadius: '8px',
  borderRadiusLarge: '16px',
  shadow: '0 2px 8px rgba(0,0,0,0.08)',
  shadowElevated: '0 8px 32px rgba(0,0,0,0.12)',
}};

export const SLIDE_DIMENSIONS = {{
  width: 960,
  height: 540,
  aspectRatio: '16:9',
}};
"""
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w') as f:
        f.write(js_content)
    print(f"  ✓ Generated {output_path}")


def generate_template_registry(templates, output_path):
    """Generate src/templates/templateRegistry.js from extracted templates."""

    registry_entries = []
    for t in templates:
        zones = t['contentZones']
        registry_entries.append({
            'templateType': t['templateType'],
            'pageSource': t['pageNumber'],
            'backgroundColor': t['backgroundColor'],
            'contentZones': zones
        })

    js_content = f"""// Auto-generated from template-slides.pdf — DO NOT EDIT MANUALLY
// Re-run extract_brand.py to regenerate

import {{ BRAND_COLORS, BRAND_TYPOGRAPHY, BRAND_SPACING }} from '../brandConfig';

export const TEMPLATE_REGISTRY = {json.dumps(registry_entries, indent=2)};

export function getTemplateByType(type) {{
  return TEMPLATE_REGISTRY.find(t => t.templateType === type) || TEMPLATE_REGISTRY[0];
}}

export function getAllTemplateTypes() {{
  return TEMPLATE_REGISTRY.map(t => t.templateType);
}}
"""

    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w') as f:
        f.write(js_content)
    print(f"  ✓ Generated {output_path}")


def print_summary(brand_data, templates):
    """Print extraction summary for verification."""
    print("\n" + "=" * 60)
    print("BRAND EXTRACTION SUMMARY")
    print("=" * 60)

    print(f"\n📎 Colors extracted: {len(brand_data.get('colors', []))}")
    for c in brand_data.get('colors', []):
        print(f"   {c}")

    roles = brand_data.get('color_roles', {})
    if roles:
        print(f"\n🎨 Color roles identified:")
        for role, color in roles.items():
            print(f"   {role}: {color}")

    print(f"\n🔤 Fonts found: {len(brand_data.get('fonts', []))}")
    for f in brand_data.get('fonts', [])[:10]:
        print(f"   {f}")

    print(f"\n📐 Font sizes: {brand_data.get('font_sizes', [])}")

    print(f"\n📄 Slide templates extracted: {len(templates)}")
    for t in templates:
        zones = [z['type'] for z in t['contentZones']]
        print(f"   Page {t['pageNumber']}: {t['templateType']} — zones: {', '.join(zones)}")

    print("\n" + "=" * 60)


def main():
    project_root = os.path.dirname(os.path.abspath(__file__))
    brand_pdf = os.path.join(project_root, 'brand-guidelines.pdf')
    template_pdf = os.path.join(project_root, 'template-slides.pdf')

    brand_config_path = os.path.join(project_root, 'src', 'brandConfig.js')
    template_registry_path = os.path.join(project_root, 'src', 'templates', 'templateRegistry.js')

    brand_pdf_exists = os.path.exists(brand_pdf)
    template_pdf_exists = os.path.exists(template_pdf)

    if not brand_pdf_exists and not template_pdf_exists:
        print("⚠️  No PDF files found. Generating defaults.")
        print("   Place brand-guidelines.pdf and template-slides.pdf in project root")
        print("   and re-run this script to extract actual brand data.\n")

        # Generate with empty data — the JS files have sensible defaults
        generate_brand_config({'colors': [], 'color_roles': {}, 'fonts': [], 'font_sizes': []}, brand_config_path)
        generate_template_registry([], template_registry_path)
        return

    check_dependencies()

    brand_data = {}
    templates = []

    if brand_pdf_exists:
        print("📖 Reading brand-guidelines.pdf...")
        brand_data = extract_brand_guidelines(brand_pdf)
    else:
        print("⚠️  brand-guidelines.pdf not found, using defaults")
        brand_data = {'colors': [], 'color_roles': {}, 'fonts': [], 'font_sizes': []}

    if template_pdf_exists:
        print("📖 Reading template-slides.pdf...")
        templates = extract_template_slides(template_pdf)
    else:
        print("⚠️  template-slides.pdf not found, using default templates")

    print("\n🔧 Generating config files...")
    generate_brand_config(brand_data, brand_config_path)
    generate_template_registry(templates, template_registry_path)

    print_summary(brand_data, templates)
    print("\n✅ Brand extraction complete. Ready to build the app.")


if __name__ == '__main__':
    main()
