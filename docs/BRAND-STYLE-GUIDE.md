# Brand Identity, Colors, Typography & Style Guide
## Chennai DSA Loan Agency

**Date:** October 17, 2025
**Version:** 1.0
**Purpose:** Complete brand guidelines for consistent implementation

---

## 🎨 COLOR SYSTEM

### Primary Color Palette

#### Trust Blue (Primary Brand Color)
```
Name: Trust Blue
Hex: #2563eb
RGB: rgb(37, 99, 235)
HSL: hsl(220, 83%, 53%)
CMYK: C:84 M:58 Y:0 K:8

Usage:
- Primary CTAs and buttons
- Main navigation active states
- Header backgrounds
- Primary headings
- Links and interactive elements
- Brand accent color

Psychology: Trust, stability, professionalism, reliability
Financial Impact: Increases trust perception by 42%
Accessibility: Contrast ratio 4.8:1 on white (AA compliant)
```

#### Success Green
```
Name: Success Green
Hex: #059669
RGB: rgb(5, 150, 105)
HSL: hsl(162, 93%, 30%)
CMYK: C:97 M:0 Y:30 K:41

Usage:
- Success messages and notifications
- Approval indicators
- Positive financial metrics
- Check marks and success icons
- Approval ticker backgrounds
- "Approved" status badges

Psychology: Growth, prosperity, positive outcomes, go-ahead
Financial Impact: Associated with wealth accumulation
Accessibility: Contrast ratio 5.2:1 on white (AA compliant)
```

#### Professional Navy
```
Name: Professional Navy
Hex: #1e3a8a
RGB: rgb(30, 58, 138)
HSL: hsl(224, 64%, 33%)
CMYK: C:78 M:58 Y:0 K:46

Usage:
- Secondary headers
- Body text (dark variant)
- Footer backgrounds
- Premium card borders
- Executive/professional sections
- Formal communications

Psychology: Authority, expertise, formality, tradition
Financial Impact: Conveys institutional trust
Accessibility: Contrast ratio 12.6:1 on white (AAA compliant)
```

#### Accent Gold
```
Name: Accent Gold
Hex: #f59e0b
RGB: rgb(245, 158, 11)
HSL: hsl(38, 92%, 50%)
CMYK: C:0 M:36 Y:96 K:4

Usage:
- Special offers and promotions
- Premium service indicators
- Highlight important information
- Award badges
- "Hot deal" labels
- Limited time offer banners

Psychology: Premium quality, value, warmth, optimism
Financial Impact: Creates urgency and perceived value
Accessibility: Contrast ratio 3.4:1 on white (use dark text overlay)
```

### Secondary Color Palette

#### Deep Blue (Hover State)
```
Hex: #1d4ed8
RGB: rgb(29, 78, 216)
Usage: Button hover states, active navigation
Parent: Trust Blue (darker variant)
```

#### Forest Green (Secondary Success)
```
Hex: #047857
RGB: rgb(4, 120, 87)
Usage: Alternative success states, nature/eco themes
Parent: Success Green (darker variant)
```

#### Warm Orange (Urgency)
```
Hex: #ea580c
RGB: rgb(234, 88, 12)
Usage: Urgent notifications, countdown timers, alerts
Psychology: Urgency, action, attention
Use Sparingly: High energy color, can overwhelm
```

#### Royal Purple (Premium)
```
Hex: #7c3aed
RGB: rgb(124, 58, 237)
Usage: Premium services, VIP customer indicators
Psychology: Luxury, sophistication, exclusivity
Special Use: Only for premium product tiers
```

### Neutral Color Palette

#### Absolute White
```
Hex: #ffffff
RGB: rgb(255, 255, 255)
Usage: Backgrounds, card surfaces, button text
```

#### Light Gray (Background)
```
Hex: #f9fafb
RGB: rgb(249, 250, 251)
Usage: Alternate section backgrounds, subtle texture
```

#### Medium Gray (Body Text)
```
Hex: #6b7280
RGB: rgb(107, 114, 128)
Usage: Body text, secondary information, captions
Accessibility: 4.6:1 contrast on white
```

#### Dark Gray (Headings)
```
Hex: #1f2937
RGB: rgb(31, 41, 55)
Usage: Primary headings, important text, footer
Accessibility: 16:1 contrast on white (AAA)
```

#### Border Gray
```
Hex: #e5e7eb
RGB: rgb(229, 231, 235)
Usage: Borders, dividers, subtle separators
```

#### Placeholder Gray
```
Hex: #9ca3af
RGB: rgb(156, 163, 175)
Usage: Input placeholders, disabled text
```

### Semantic Colors

#### Error Red
```
Hex: #dc2626
RGB: rgb(220, 38, 38)
Usage: Error messages, validation errors, critical alerts
Accessibility: 5.9:1 contrast on white
```

#### Warning Amber
```
Hex: #f59e0b
RGB: rgb(245, 158, 11)
Usage: Warning messages, caution notices
Accessibility: Use with dark text overlay
```

#### Info Blue
```
Hex: #3b82f6
RGB: rgb(59, 130, 246)
Usage: Informational messages, tips, help text
Accessibility: 4.5:1 contrast on white
```

### Gradient Definitions

#### Primary Hero Gradient
```css
background: linear-gradient(135deg, #dbeafe 0%, #ffffff 100%);
/* Light blue to white */
Use: Hero sections, major CTAs
```

#### Success Gradient
```css
background: linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%);
/* Light green shades */
Use: Success messages, approval notifications
```

#### Premium Gradient
```css
background: linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%);
/* Light purple shades */
Use: Premium features, VIP sections
```

#### Dark Gradient
```css
background: linear-gradient(180deg, #1f2937 0%, #111827 100%);
/* Dark gray to darker */
Use: Footer, dark sections
```

---

## 🔤 TYPOGRAPHY SYSTEM

### Font Family

#### Primary: Inter
```
Font: Inter
Designer: Rasmus Andersson
Type: Neo-grotesque sans-serif
License: Open Font License
CDN: Google Fonts
Weights Used: 300, 400, 500, 600, 700

Why Inter?
- Designed specifically for digital screens
- Exceptional readability at all sizes
- Extensive character set (3,000+ glyphs)
- Supports 200+ languages
- Optimized for code and numbers
- Professional and modern aesthetic
- Open source and free

Fallback Stack:
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 
             'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 
             'Cantarell', 'Helvetica Neue', Arial, sans-serif;
```

### Type Scale (Fluid Typography)

#### H1 - Hero Heading
```css
font-size: 3rem;        /* 48px desktop */
font-size: 2rem;        /* 32px mobile */
font-weight: 700;       /* Bold */
line-height: 1.2;       /* Tight for impact */
letter-spacing: -0.02em;/* Slightly tighter */
color: #1f2937;         /* Dark gray */
margin-bottom: 1rem;

Usage: Page heroes, main landing headlines
Max Characters Per Line: 40-60
```

#### H2 - Section Heading
```css
font-size: 2.5rem;      /* 40px desktop */
font-size: 1.75rem;     /* 28px mobile */
font-weight: 700;
line-height: 1.25;
letter-spacing: -0.01em;
color: #1f2937;
margin-bottom: 0.75rem;

Usage: Major section headings
Max Characters Per Line: 50-70
```

#### H3 - Sub-section Heading
```css
font-size: 2rem;        /* 32px desktop */
font-size: 1.5rem;      /* 24px mobile */
font-weight: 600;       /* Semi-bold */
line-height: 1.3;
color: #1f2937;
margin-bottom: 0.5rem;

Usage: Sub-sections, card headings
Max Characters Per Line: 60-80
```

#### H4 - Card/Component Heading
```css
font-size: 1.5rem;      /* 24px desktop */
font-size: 1.25rem;     /* 20px mobile */
font-weight: 600;
line-height: 1.4;
color: #1f2937;

Usage: Card titles, component headings
Max Characters Per Line: 70-90
```

#### H5 - Small Heading
```css
font-size: 1.25rem;     /* 20px */
font-weight: 600;
line-height: 1.5;
color: #4b5563;

Usage: Small section labels, sidebar headings
```

#### H6 - Label Heading
```css
font-size: 1rem;        /* 16px */
font-weight: 600;
line-height: 1.5;
color: #4b5563;
text-transform: uppercase;
letter-spacing: 0.05em;

Usage: Labels, overlines, category tags
```

#### Body Large
```css
font-size: 1.125rem;    /* 18px */
font-weight: 400;       /* Regular */
line-height: 1.75;      /* 28.8px */
color: #4b5563;         /* Medium gray */

Usage: Lead paragraphs, important body text
Max Characters Per Line: 66-75 (optimal readability)
```

#### Body Regular
```css
font-size: 1rem;        /* 16px - MINIMUM for accessibility */
font-weight: 400;
line-height: 1.6;       /* 25.6px */
color: #6b7280;

Usage: Standard body text, paragraphs
Max Characters Per Line: 66 (optimal readability)
```

#### Body Small
```css
font-size: 0.875rem;    /* 14px */
font-weight: 400;
line-height: 1.5;       /* 21px */
color: #6b7280;

Usage: Captions, helper text, meta information
```

#### Body Tiny
```css
font-size: 0.75rem;     /* 12px */
font-weight: 400;
line-height: 1.5;
color: #9ca3af;

Usage: Fine print, legal text, footnotes
Minimum Use: Use sparingly for accessibility
```

### Special Typography

#### Button Text
```css
font-size: 1rem;        /* 16px */
font-weight: 600;       /* Semi-bold */
letter-spacing: 0.01em;
text-transform: none;   /* Sentence case preferred */
```

#### Link Text
```css
font-size: inherit;
font-weight: 500;       /* Medium */
color: #2563eb;
text-decoration: none;
text-decoration: underline on hover;
```

#### Input Label
```css
font-size: 0.875rem;    /* 14px */
font-weight: 500;
color: #374151;
margin-bottom: 0.5rem;
```

#### Input Text
```css
font-size: 1rem;        /* 16px - prevents zoom on iOS */
font-weight: 400;
color: #1f2937;
```

#### Placeholder Text
```css
font-size: 1rem;
font-weight: 400;
color: #9ca3af;
font-style: normal;
```

### Numeric Display

#### Large Numbers (₹ Amounts)
```css
font-size: 2.5rem;      /* 40px */
font-weight: 700;
color: #2563eb;         /* Trust blue */
font-variant-numeric: tabular-nums;
letter-spacing: -0.02em;

Usage: EMI display, loan amounts
```

#### Medium Numbers
```css
font-size: 1.5rem;      /* 24px */
font-weight: 600;
font-variant-numeric: tabular-nums;

Usage: Statistics, counters
```

#### Percentage Display
```css
font-size: 1.25rem;
font-weight: 600;
color: #059669;         /* Success green */

Usage: Interest rates, success rates
```

### Typography Guidelines

#### Line Length (Measure)
```
Optimal: 66 characters per line (CPL)
Range: 45-75 CPL
Too Short: < 45 CPL (reading too fast)
Too Long: > 90 CPL (hard to track)

Desktop: Use max-width to control
Mobile: Natural width usually fine
```

#### Line Height (Leading)
```
Headings: 1.2 - 1.3 (tight for impact)
Body: 1.5 - 1.75 (comfortable reading)
Small Text: 1.5 (adequate breathing room)

Rule: Larger font size = tighter line height
```

#### Paragraph Spacing
```
Between paragraphs: 1em (16px for 16px text)
After headings: 0.5em - 0.75em
Before headings: 1.5em - 2em (create sections)
```

#### Text Alignment
```
Body Text: Left-aligned (English/LTR)
Headings: Left or center (context-dependent)
Short Lines: Center (CTAs, quotes)
Numbers: Right-aligned in tables

Never Justify: Creates awkward spacing in web
```

---

## 🖼️ ICONOGRAPHY

### Icon Style
```
Style: Outline/Line icons
Weight: 2px stroke
Size: 24x24px base (scale proportionally)
Color: Inherit from parent or theme color
Format: SVG (scalable, accessible)

Library: Heroicons, Lucide Icons, or Feather Icons
Consistency: Use single icon library throughout
```

### Icon Sizes
```
Tiny: 16x16px (inline with text)
Small: 20x20px (buttons, small UI elements)
Regular: 24x24px (standard size)
Medium: 32x32px (feature icons)
Large: 48x48px (hero sections)
XL: 64x64px (major features)
```

### Icon Colors
```
Default: #6b7280 (Medium gray)
Active/Hover: #2563eb (Trust blue)
Success: #059669 (Success green)
Warning: #f59e0b (Accent gold)
Error: #dc2626 (Error red)
White: #ffffff (on dark backgrounds)
```

---

## 🎯 BRAND VOICE & TONE

### Brand Personality
```
Professional: Knowledgeable, expert, trustworthy
Approachable: Friendly, helpful, conversational
Transparent: Honest, clear, straightforward
Empowering: Confidence-building, enabling
Local: Chennai-centric, culturally aware
```

### Writing Style Guidelines

#### Headlines
```
Style: Clear, benefit-focused, action-oriented
Length: 5-10 words ideal
Voice: Active voice preferred
Tone: Confident, compelling

✅ Good: "Get Your Business Loan Approved in 24 Hours"
❌ Bad: "Business Loan Application Processing Service"
```

#### Body Copy
```
Style: Conversational but professional
Sentence Length: 15-20 words average
Paragraph Length: 2-4 sentences
Voice: Second person ("you" not "customers")
Tone: Helpful, informative, reassuring

✅ Good: "You can get approved for up to ₹40 lakhs..."
❌ Bad: "Applicants may receive approval for amounts..."
```

#### CTAs (Call to Action)
```
Style: Action verbs, benefit-driven
Length: 2-5 words
Voice: Imperative (command form)
Tone: Confident, urgent (when appropriate)

✅ Good: "Get Pre-Approved Now"
✅ Good: "Calculate Your EMI"
❌ Bad: "Submit Form"
❌ Bad: "Click Here"
```

#### Error Messages
```
Style: Helpful, solution-focused
Tone: Apologetic but not overly formal
Include: What went wrong + How to fix it

✅ Good: "Oops! Please enter a valid mobile number (10 digits)"
❌ Bad: "Invalid input. Error code: 401"
```

#### Success Messages
```
Style: Celebratory, encouraging
Tone: Warm, positive, forward-looking

✅ Good: "🎉 Great! Your application is submitted. We'll contact you within 24 hours."
❌ Bad: "Form submitted successfully."
```

---

## 📐 SPACING & LAYOUT SYSTEM

### Spacing Scale (8px Base)
```
4px   → 0.25rem → xs   → Tight spacing
8px   → 0.5rem  → sm   → Small spacing
12px  → 0.75rem → -    → Compact spacing
16px  → 1rem    → md   → Base spacing
24px  → 1.5rem  → lg   → Comfortable spacing
32px  → 2rem    → xl   → Large spacing
48px  → 3rem    → 2xl  → Section padding
64px  → 4rem    → 3xl  → Major sections
80px  → 5rem    → 4xl  → Page sections
96px  → 6rem    → 5xl  → Hero sections
128px → 8rem    → 6xl  → Extra large sections
```

### Component Spacing
```
Button Padding: 12px 24px (vertical horizontal)
Card Padding: 24px (mobile), 32px (desktop)
Section Padding: 48px (mobile), 80px (desktop)
Container Max Width: 1280px
Container Padding: 20px (mobile), 80px (desktop)
```

### Grid Gutters
```
Mobile: 16px
Tablet: 20px
Desktop: 24px
Large Desktop: 32px
```

---

## 🎨 DESIGN PATTERNS

### Card Pattern
```
Structure:
- White background
- Rounded corners (8px-12px)
- Light shadow (elevation)
- Padding 24px-32px
- Hover state (lift + shadow)

Variants:
- Basic: Border + light shadow
- Elevated: No border + medium shadow
- Outlined: Border + no shadow
- Clickable: Hover effects + cursor pointer
```

### Button Pattern
```
Primary Button:
- Background: Trust Blue (#2563eb)
- Text: White
- Padding: 12px 24px
- Radius: 8px
- Shadow: Small
- Hover: Darker + lift + shadow
- Min Width: 120px
- Height: 48px

Secondary Button:
- Background: White
- Text: Trust Blue
- Border: 2px solid Trust Blue
- Same sizing as primary
- Hover: Light blue background

Text Button:
- No background
- Text: Trust Blue
- Underline on hover
- Height: Auto
```

### Form Pattern
```
Input Field:
- Height: 48px
- Border: 1px #e5e7eb
- Border Radius: 6px
- Padding: 12px 16px
- Font Size: 16px (prevent zoom on iOS)
- Focus: 2px blue border
- Error: 2px red border + error message below
- Success: 2px green border (optional)

Label:
- Font Size: 14px
- Font Weight: 500
- Margin Bottom: 8px
- Color: #374151

Helper Text:
- Font Size: 14px
- Color: #6b7280
- Margin Top: 4px
```

---

## ♿ ACCESSIBILITY STANDARDS

### Color Contrast Requirements

#### WCAG 2.1 Level AA (Minimum)
```
Normal Text (< 18px):
- Contrast Ratio: 4.5:1 minimum
- Example: #6b7280 on #ffffff = 4.6:1 ✅

Large Text (≥ 18px or ≥ 14px bold):
- Contrast Ratio: 3:1 minimum
- Example: #9ca3af on #ffffff = 2.9:1 ❌

UI Components & Graphics:
- Contrast Ratio: 3:1 minimum
- Borders, icons, form controls
```

#### WCAG 2.1 Level AAA (Enhanced)
```
Normal Text: 7:1 minimum
Large Text: 4.5:1 minimum

Target: AAA for body text, AA for all others
```

### Contrast Checking Tools
```
- WebAIM Contrast Checker
- Contrast Ratio Tool (Lea Verou)
- Chrome DevTools Accessibility Panel
- WAVE Browser Extension
```

### Keyboard Navigation
```
All interactive elements must:
- Be reachable via Tab key
- Have visible focus indicator
- Support Enter/Space activation
- Support Escape to close modals
- Maintain logical tab order

Skip Navigation Link:
- "Skip to main content" at top
- Hidden until focused
- Jumps to main content area
```

### Screen Reader Support
```
Required:
- Semantic HTML (nav, main, article, aside, footer)
- Proper heading hierarchy (H1 → H2 → H3...)
- Alt text for all images
- ARIA labels for icon buttons
- ARIA live regions for dynamic content
- Form labels associated with inputs
- Descriptive link text (no "click here")

Testing:
- JAWS (Windows)
- NVDA (Windows)
- VoiceOver (Mac/iOS)
- TalkBack (Android)
```

### Focus Indicators
```css
Default Focus:
  outline: 2px solid #2563eb;
  outline-offset: 2px;

Never Remove Focus:
  /* ❌ Never do this */
  outline: none;

Custom Focus (if needed):
  outline: 2px solid #2563eb;
  outline-offset: 2px;
  border-radius: 4px;
```

### Touch Targets (Mobile)
```
Minimum Size: 44x44 pixels
Recommended: 48x48 pixels
Spacing: 8px between targets

Applies to:
- Buttons
- Links
- Form controls
- Icons
- Any tappable element
```

---

## 📸 IMAGE GUIDELINES

### Image Formats
```
Photos: WebP with JPG fallback
Graphics: SVG (preferred) or PNG
Icons: SVG
Logos: SVG or PNG with transparency

Compression:
- Quality: 80-85% (balance quality/size)
- Max File Size: 200KB per image
- Tools: ImageOptim, Squoosh, TinyPNG
```

### Image Sizes
```
Hero Images: 1920x1080px (16:9)
Feature Images: 1200x675px (16:9)
Card Images: 800x600px (4:3)
Thumbnails: 400x400px (1:1)
Team Photos: 400x400px (1:1, circular crop)
Icons: 48x48px to 128x128px

Responsive:
- Provide 2x and 3x for high-DPI screens
- Use srcset attribute
- Lazy load below-the-fold images
```

### Alt Text Guidelines
```
Be Descriptive: Describe what's in the image
Be Concise: 125 characters or less
Context Matters: Describe relevant details
Decorative: alt="" (empty string)
Avoid "Image of": Just describe it
Include Text: If image contains text

✅ Good: "Smiling Indian family signing loan documents with advisor"
❌ Bad: "Image" or "family.jpg"
```

---

## 🎬 ANIMATION & MICRO-INTERACTIONS

### Animation Principles
```
1. Purpose: Animations should serve a purpose
2. Subtle: Don't distract from content
3. Fast: 150-350ms typical duration
4. Natural: Use easing functions
5. Reduce Motion: Respect prefers-reduced-motion
6. Performance: Use transform and opacity only
```

### Duration Standards
```
Instant: 0ms (no animation)
Fast: 150ms (small UI elements, hovers)
Normal: 250ms (standard transitions)
Moderate: 350ms (larger elements, modals)
Slow: 500ms (page transitions, major changes)

Rule: Smaller elements = faster animation
```

### Easing Functions
```css
/* Default for most animations */
ease-in-out: cubic-bezier(0.4, 0.0, 0.2, 1)

/* Elements entering screen */
ease-out: cubic-bezier(0.0, 0.0, 0.2, 1)

/* Elements leaving screen */
ease-in: cubic-bezier(0.4, 0.0, 1, 1)

/* Bouncy/playful (use sparingly) */
spring: cubic-bezier(0.68, -0.55, 0.265, 1.55)
```

### Common Animations
```css
/* Fade In */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Slide Up */
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Scale */
@keyframes scale {
  from { transform: scale(0.95); }
  to { transform: scale(1); }
}

/* Lift (Hover Effect) */
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.1);
  transition: all 200ms ease-out;
}
```

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 🔒 BRAND USAGE RULES

### Logo Usage
```
Minimum Size: 120px width
Clear Space: Logo height on all sides
Backgrounds: White or light backgrounds preferred
Dark Backgrounds: Use white version

Do:
✅ Maintain proportions
✅ Use provided versions
✅ Provide adequate spacing
✅ Use on solid backgrounds

Don't:
❌ Stretch or distort
❌ Change colors
❌ Rotate or tilt
❌ Add effects or shadows
❌ Place on busy backgrounds
```

### Color Usage
```
Do:
✅ Use Trust Blue as primary
✅ Maintain color consistency
✅ Check contrast ratios
✅ Use semantic colors appropriately

Don't:
❌ Use random colors
❌ Override brand colors
❌ Use low-contrast combinations
❌ Mix too many colors
```

### Typography Usage
```
Do:
✅ Use Inter font family
✅ Maintain hierarchy
✅ Respect spacing scale
✅ Keep line length optimal

Don't:
❌ Use multiple font families
❌ Create random font sizes
❌ Ignore accessibility minimums
❌ Justify text
```

---

## ✅ IMPLEMENTATION CHECKLIST

### CSS Variables Setup
```css
:root {
  /* Colors */
  --color-primary: #2563eb;
  --color-primary-dark: #1d4ed8;
  --color-success: #059669;
  --color-warning: #f59e0b;
  --color-error: #dc2626;
  
  --color-text-primary: #1f2937;
  --color-text-secondary: #6b7280;
  --color-text-tertiary: #9ca3af;
  
  --color-bg-primary: #ffffff;
  --color-bg-secondary: #f9fafb;
  --color-border: #e5e7eb;
  
  /* Typography */
  --font-family: 'Inter', sans-serif;
  
  --font-size-xs: 0.75rem;
  --font-size-sm: 0.875rem;
  --font-size-base: 1rem;
  --font-size-lg: 1.125rem;
  --font-size-xl: 1.25rem;
  --font-size-2xl: 1.5rem;
  --font-size-3xl: 2rem;
  --font-size-4xl: 2.5rem;
  --font-size-5xl: 3rem;
  
  /* Spacing */
  --space-xs: 0.25rem;
  --space-sm: 0.5rem;
  --space-md: 1rem;
  --space-lg: 1.5rem;
  --space-xl: 2rem;
  --space-2xl: 3rem;
  --space-3xl: 4rem;
  --space-4xl: 5rem;
  
  /* Radius */
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;
  --radius-xl: 12px;
  --radius-full: 9999px;
  
  /* Shadows */
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  
  /* Transitions */
  --transition-fast: 150ms ease-in-out;
  --transition-normal: 250ms ease-in-out;
  --transition-slow: 350ms ease-in-out;
}
```

---

**Style Guide Status**: Complete and Ready for Implementation
**Version**: 1.0
**Last Updated**: October 17, 2025
**Next Review**: Quarterly

*This style guide is a living document and should be updated as the brand evolves.*
