# Detailed Wireframes & Design Specifications
## Chennai DSA Loan Agency Website

**Date:** October 17, 2025
**Purpose:** Visual layout planning for all pages

---

## 📐 DESIGN SPECIFICATIONS

### Grid System
- **Container Max Width**: 1280px
- **Gutter**: 24px (desktop), 16px (mobile)
- **Columns**: 12-column grid
- **Margins**: 80px (desktop), 40px (tablet), 20px (mobile)

### Spacing Scale (Consistent Rhythm)
```
4px   → xs  (Tight spacing)
8px   → sm  (Small spacing)
16px  → md  (Standard spacing)
24px  → lg  (Medium spacing)
32px  → xl  (Large spacing)
48px  → 2xl (Section padding)
64px  → 3xl (Major section breaks)
80px  → 4xl (Page sections)
```

### Component Dimensions
- **Button Height**: 48px (mobile), 44px (desktop)
- **Input Height**: 48px (all devices)
- **Card Padding**: 24px (mobile), 32px (desktop)
- **Section Padding**: 48px vertical (mobile), 80px (desktop)

---

## 🏠 HOMEPAGE WIREFRAME (DETAILED)

### Header Component (Sticky)
```
┌──────────────────────────────────────────────────────────────┐
│ [Logo Image]  Chennai Loan DSA                               │
│                                                               │
│  Home   Products ▼   Calculator   About   Contact            │
│                                                               │
│                        [Apply Now]  [Calculate EMI]  📞 Call  │
└──────────────────────────────────────────────────────────────┘
Height: 72px desktop, 64px mobile
Background: White (#ffffff)
Shadow: 0 2px 8px rgba(0,0,0,0.1)
```

### Hero Section
```
┌──────────────────────────────────────────────────────────────┐
│                                                               │
│  ┌─────────── LEFT (60%) ───────────┐  ┌── RIGHT (40%) ──┐  │
│  │                                    │  │                 │  │
│  │  Unlock Your Financial Dreams      │  │  [Hero Image]   │  │
│  │  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │  │   Professional  │  │
│  │  H1 (48px, Bold, Navy)            │  │   Person with   │  │
│  │                                    │  │   Laptop        │  │
│  │  Instant Loan Approvals in 24hrs  │  │                 │  │
│  │  ────────────────────────────────  │  │                 │  │
│  │  P (18px, Medium Gray)            │  │                 │  │
│  │                                    │  │                 │  │
│  │  Your trusted DSA partner in      │  │                 │  │
│  │  Chennai. Transparent, Fast...     │  │                 │  │
│  │                                    │  │                 │  │
│  │  ┌──────────────┐ ┌─────────────┐ │  │                 │  │
│  │  │ Get Pre-     │ │ Calculate   │ │  │                 │  │
│  │  │ Approved Now │ │ Your EMI    │ │  │                 │  │
│  │  │ (Primary)    │ │ (Secondary) │ │  │                 │  │
│  │  └──────────────┘ └─────────────┘ │  │                 │  │
│  │                                    │  │                 │  │
│  │  ✅ RBI Compliant  ✅ 500+ Success │  │                 │  │
│  │  ✅ 15+ Partners   ✅ Zero Hidden  │  │                 │  │
│  │                                    │  │                 │  │
│  └────────────────────────────────────┘  └─────────────────┘  │
│                                                               │
└──────────────────────────────────────────────────────────────┘
Height: 600px desktop, auto mobile (stacked)
Background: Linear gradient (light blue to white)
Padding: 80px vertical
```

### Real-Time Approval Ticker
```
┌──────────────────────────────────────────────────────────────┐
│ 🎉 Rajesh K. from Velachery got ₹15L Business Loan approved! │
│ ✅ Priya S. from Anna Nagar received ₹8L Personal Loan in... │
└──────────────────────────────────────────────────────────────┘
Height: 48px
Background: Success Green (#059669)
Animation: Horizontal scroll (marquee)
Text: White, 14px
```

### Trust Indicators Bar
```
┌──────────────────────────────────────────────────────────────┐
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐        │
│ │ ✅ RBI   │ │ 500+     │ │ 15+      │ │ ZERO     │        │
│ │ Compliant│ │ Success  │ │ Banking  │ │ Hidden   │        │
│ │          │ │ Stories  │ │ Partners │ │ Charges  │        │
│ └──────────┘ └──────────┘ └──────────┘ └──────────┘        │
└──────────────────────────────────────────────────────────────┘
Height: 120px
Background: Light Blue (#f0f9ff)
Cards: 4 columns desktop, 2x2 mobile
Icon: 32px, Color accent
Text: 16px bold heading, 14px body
```

### Why Choose Us Section
```
┌──────────────────────────────────────────────────────────────┐
│                                                               │
│                    Why Choose Us                              │
│                    ────────────                               │
│           H2 (40px, Bold, Center)                            │
│                                                               │
│  ┌────────────┐ ┌────────────┐ ┌────────────┐              │
│  │ ⚡ Icon    │ │ 💯 Icon    │ │ 🎯 Icon    │              │
│  │            │ │            │ │            │              │
│  │ Lightning  │ │ Guaranteed │ │ Maximum    │              │
│  │ Fast       │ │ Trans-     │ │ Approval   │              │
│  │ Processing │ │ parency    │ │ Chances    │              │
│  │            │ │            │ │            │              │
│  │ 24-48 Hour │ │ No Hidden  │ │ 15+ Banking│              │
│  │ Approvals  │ │ Surprises  │ │ Partners   │              │
│  │            │ │            │ │            │              │
│  │ While banks│ │ Every      │ │ When one   │              │
│  │ take weeks │ │ charge     │ │ says no... │              │
│  │ ...        │ │ upfront... │ │ ...        │              │
│  └────────────┘ └────────────┘ └────────────┘              │
│                                                               │
│  ┌────────────┐ ┌────────────┐ ┌────────────┐              │
│  │ 🔒 Icon    │ │ 💡 Icon    │ │ 📱 Icon    │              │
│  │ ...        │ │ ...        │ │ ...        │              │
│  └────────────┘ └────────────┘ └────────────┘              │
│                                                               │
└──────────────────────────────────────────────────────────────┘
Padding: 80px vertical
Background: White
Grid: 3 columns desktop, 1 column mobile
Card: Padding 32px, Shadow on hover
Icon: 48px size, colored
```

### Loan Products Showcase
```
┌──────────────────────────────────────────────────────────────┐
│                                                               │
│               Our Loan Products                               │
│               ──────────────────                              │
│        Choose the Perfect Loan for You                        │
│                                                               │
│  ┌─────────────────┐ ┌─────────────────┐                    │
│  │ 💼              │ │ 🏠              │                    │
│  │                 │ │                 │                    │
│  │ Personal Loan   │ │ Home Loan       │                    │
│  │ ═══════════════ │ │ ═══════════════ │                    │
│  │                 │ │                 │                    │
│  │ ₹50K - ₹40L     │ │ Up to ₹10 Cr    │                    │
│  │ From 10.5% p.a. │ │ From 8.5% p.a.  │                    │
│  │ 12-60 months    │ │ Up to 30 years  │                    │
│  │                 │ │                 │                    │
│  │ ✓ No collateral │ │ ✓ Best rates    │                    │
│  │ ✓ 24hr approval │ │ ✓ Tax benefits  │                    │
│  │ ✓ Flexible EMI  │ │ ✓ Top-up option │                    │
│  │                 │ │                 │                    │
│  │ [Apply Now] →   │ │ [Apply Now] →   │                    │
│  └─────────────────┘ └─────────────────┘                    │
│                                                               │
│  ┌─────────────────┐ ┌─────────────────┐                    │
│  │ 💰 Business     │ │ 🏛️ LAP         │                    │
│  │ ...             │ │ ...             │                    │
│  └─────────────────┘ └─────────────────┘                    │
│                                                               │
└──────────────────────────────────────────────────────────────┘
Padding: 80px vertical
Background: Light Gray (#f9fafb)
Grid: 2x2 desktop, 1 column mobile
Card: White background, rounded corners 12px
Hover: Lift effect with shadow
CTA: Full width button
```

### EMI Calculator Section
```
┌──────────────────────────────────────────────────────────────┐
│                                                               │
│              Calculate Your EMI                               │
│              ─────────────────                                │
│       Plan Your Loan Payments Instantly                       │
│                                                               │
│  ┌────────────────────────┐  ┌──────────────────────┐       │
│  │ INPUTS (Left)          │  │ RESULTS (Right)      │       │
│  │                        │  │                      │       │
│  │ Loan Amount            │  │ Monthly EMI          │       │
│  │ ₹ [━━━━●━━━━━] ₹40L   │  │ ₹ 23,456             │       │
│  │                        │  │ ═══════════════      │       │
│  │ Interest Rate          │  │ [Pie Chart]          │       │
│  │ % [━━●━━━━━━] 24%     │  │                      │       │
│  │                        │  │ Principal: ₹10L      │       │
│  │ Tenure                 │  │ Interest:  ₹4.2L     │       │
│  │ [━━━━━●━━━━] 60 mon   │  │ Total:     ₹14.2L    │       │
│  │                        │  │                      │       │
│  │ [Calculate]            │  │ [View Breakdown]     │       │
│  └────────────────────────┘  └──────────────────────┘       │
│                                                               │
└──────────────────────────────────────────────────────────────┘
Padding: 80px vertical
Background: White
Layout: 50-50 split desktop, stacked mobile
Sliders: Blue accent, large thumb
Results: Large numbers, visual chart
```

### Success Stories Carousel
```
┌──────────────────────────────────────────────────────────────┐
│                                                               │
│            Success Stories                                    │
│            ───────────────                                    │
│      Real People, Real Dreams, Real Results                   │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │                                                       │   │
│  │  ┌─────┐  "Thanks to Chennai DSA, I got ₹15L        │   │
│  │  │Photo│  business loan in just 48 hours. My         │   │
│  │  │     │  textile business has doubled since!"        │   │
│  │  └─────┘                                              │   │
│  │          ⭐⭐⭐⭐⭐                                     │   │
│  │          Rajesh Kumar - Textile Business Owner        │   │
│  │          Chennai, Tamil Nadu                          │   │
│  │                                                       │   │
│  │  Loan Amount: ₹15,00,000 | Approved in: 48 hours    │   │
│  │                                                       │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
│           ◀  ● ○ ○ ○  ▶                                     │
│                                                               │
└──────────────────────────────────────────────────────────────┘
Padding: 80px vertical
Background: Light Blue gradient
Carousel: Auto-play, manual navigation
Card: White, shadow, rounded
Photo: Circular, 80px diameter
Rating: Star icons
Navigation: Dots + arrows
```

### How It Works (Process)
```
┌──────────────────────────────────────────────────────────────┐
│                                                               │
│              How It Works                                     │
│              ────────────                                     │
│        Get Your Loan in 4 Simple Steps                        │
│                                                               │
│  ┌──────┐      ┌──────┐      ┌──────┐      ┌──────┐        │
│  │  1   │──────│  2   │──────│  3   │──────│  4   │        │
│  │      │      │      │      │      │      │      │        │
│  │ 📝   │      │ 📄   │      │ ✅   │      │ 💰   │        │
│  │      │      │      │      │      │      │      │        │
│  │Apply │      │Submit│      │Get   │      │Receive│        │
│  │Online│      │Docs  │      │Approv│      │Amount│        │
│  │      │      │      │      │      │      │      │        │
│  │Fill  │      │Upload│      │Bank  │      │Money │        │
│  │form  │      │papers│      │approv│      │in    │        │
│  │in 5  │      │easily│      │es    │      │your  │        │
│  │mins  │      │      │      │fast  │      │account│        │
│  └──────┘      └──────┘      └──────┘      └──────┘        │
│                                                               │
└──────────────────────────────────────────────────────────────┘
Padding: 80px vertical
Background: White
Layout: 4 columns desktop, vertical mobile
Icons: 64px, colored
Connector: Dashed line with arrow
Text: Centered, 16px
```

### Eligibility Game
```
┌──────────────────────────────────────────────────────────────┐
│                                                               │
│          🎮 Unlock Your Loan Superpower!                     │
│          ════════════════════════════════                     │
│       Take Our Fun Quiz & Discover Your Loan Potential        │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │                                                       │   │
│  │  Question 1 of 5                                      │   │
│  │  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━    │   │
│  │  [Progress: 20%]                                      │   │
│  │                                                       │   │
│  │  What is your monthly income?                         │   │
│  │                                                       │   │
│  │  ○ Below ₹25,000                                      │   │
│  │  ○ ₹25,000 - ₹50,000                                 │   │
│  │  ○ ₹50,000 - ₹1,00,000                               │   │
│  │  ○ Above ₹1,00,000                                    │   │
│  │                                                       │   │
│  │              [Next Question →]                        │   │
│  │                                                       │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
│  Unlock: 🏆 Loan Rookie | 🏆 Credit Warrior | 🏆 Champion   │
│                                                               │
└──────────────────────────────────────────────────────────────┘
Padding: 80px vertical
Background: Purple gradient
Card: White, centered, max-width 600px
Progress: Blue bar
Options: Radio buttons, large touch targets
Animation: Smooth transitions between questions
```

### FAQ Section
```
┌──────────────────────────────────────────────────────────────┐
│                                                               │
│          Frequently Asked Questions                           │
│          ─────────────────────────                            │
│       Quick Answers to Common Questions                       │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ What documents do I need for a personal loan?    [+] │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ How fast can my loan be approved?                [-] │   │
│  ├──────────────────────────────────────────────────────┤   │
│  │ Your loan can be approved in as little as 24-48     │   │
│  │ hours! We work with 15+ banking partners to ensure   │   │
│  │ the fastest processing times in Chennai. Once...     │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ Do you charge any hidden fees?                   [+] │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ What is the minimum credit score required?       [+] │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
│           [View All FAQs →]                                  │
│                                                               │
└──────────────────────────────────────────────────────────────┘
Padding: 80px vertical
Background: Light Gray
Accordion: Expand/collapse with animation
Border: 1px light gray
Hover: Background highlight
Icon: Plus/minus toggle
```

### Final CTA Section
```
┌──────────────────────────────────────────────────────────────┐
│                                                               │
│               Ready to Get Started?                           │
│               ════════════════════                            │
│                                                               │
│       Join 500+ Happy Customers Who Trusted Us                │
│     Get Your Loan Approved in 24 Hours - Apply Now!          │
│                                                               │
│            ┌─────────────────────────────┐                   │
│            │   Get Instant Pre-Approval   │                   │
│            │        (Primary CTA)         │                   │
│            └─────────────────────────────┘                   │
│                                                               │
│            ┌─────────────────────────────┐                   │
│            │      Talk to an Expert       │                   │
│            │       (Secondary CTA)        │                   │
│            └─────────────────────────────┘                   │
│                                                               │
│              📞 +91-9876543210                               │
│              ✉️ info@chennailoandsa.com                      │
│                                                               │
└──────────────────────────────────────────────────────────────┘
Padding: 100px vertical
Background: Blue gradient
Text: White, centered
Buttons: Large (56px height), centered
Spacing: 16px between elements
```

### Footer
```
┌──────────────────────────────────────────────────────────────┐
│                                                               │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐           │
│  │ Quick Links │ │ Loan        │ │ Contact     │           │
│  │             │ │ Products    │ │ Us          │           │
│  │ • About Us  │ │ • Personal  │ │ 📍 Chennai  │           │
│  │ • Contact   │ │ • Business  │ │ 📞 +91-98... │           │
│  │ • Calculator│ │ • Home      │ │ ✉️ info@... │           │
│  │ • FAQ       │ │ • LAP       │ │ 🕐 9AM-6PM  │           │
│  │ • Blog      │ │ • Car       │ │             │           │
│  └─────────────┘ └─────────────┘ └─────────────┘           │
│                                                               │
│  ┌─────────────┐ ┌─────────────────────────────┐            │
│  │ Legal       │ │ Follow Us                    │            │
│  │             │ │ [f] [t] [in] [ig] [yt]      │            │
│  │ • Privacy   │ │                              │            │
│  │ • Terms     │ │ Newsletter                   │            │
│  │ • Compliance│ │ ┌──────────────┐ [Subscribe] │            │
│  │ • Disclaimer│ │ │ Your email   │             │            │
│  └─────────────┘ └──────────────────────────────┘            │
│                                                               │
│  ────────────────────────────────────────────────────────    │
│                                                               │
│  © 2025 Chennai Loan DSA. RBI Registered. All rights reserved│
│  Disclaimer: Final loan approval at bank's discretion         │
│                                                               │
└──────────────────────────────────────────────────────────────┘
Padding: 48px vertical
Background: Dark Gray (#1f2937)
Text: Light Gray (#9ca3af)
Links: White on hover
Grid: 4-column desktop, stack mobile
Social: Icon buttons, colored on hover
```

---

## 📄 PERSONAL LOAN PAGE WIREFRAME

### Hero Banner
```
┌──────────────────────────────────────────────────────────────┐
│ ┌────────────────────────────────────────────────────────┐  │
│ │ Home > Loan Products > Personal Loan                   │  │
│ └────────────────────────────────────────────────────────┘  │
│                                                               │
│              💼 Personal Loan                                │
│              ═══════════════                                 │
│         Dreams Don't Wait - Get Cash Instantly!              │
│                                                               │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐      │
│  │ Amount   │ │ Rate     │ │ Tenure   │ │ Time     │      │
│  │ ₹50K-    │ │ From     │ │ 12-60    │ │ 24 Hours │      │
│  │ ₹40L     │ │ 10.5% pa │ │ Months   │ │ Approval │      │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘      │
│                                                               │
│           [Apply for Personal Loan →]                        │
│                                                               │
└──────────────────────────────────────────────────────────────┘
Height: 400px
Background: Blue gradient with pattern
```

### Features Table
```
┌──────────────────────────────────────────────────────────────┐
│              Why Choose Our Personal Loan?                    │
│                                                               │
│  ✓ No Collateral Required      ✓ Flexible Repayment Options │
│  ✓ Quick 24-Hour Approval      ✓ Balance Transfer Facilities │
│  ✓ Competitive Interest Rates  ✓ Top-up Loan Available      │
│  ✓ Simple Eligibility Criteria ✓ Minimal Documentation      │
│                                                               │
└──────────────────────────────────────────────────────────────┘
Grid: 2 columns desktop, 1 mobile
Icons: Checkmark green
Spacing: 16px between items
```

### Perfect For Section
```
┌──────────────────────────────────────────────────────────────┐
│              Perfect For These Needs                          │
│              ──────────────────────                           │
│                                                               │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐       │
│  │ 💒       │ │ 🏥       │ │ 🏠       │ │ ✈️       │       │
│  │ Wedding  │ │ Medical  │ │ Home     │ │ Vacation │       │
│  │ Expenses │ │ Emergency│ │ Renovate │ │ Planning │       │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘       │
│                                                               │
│  ┌──────────┐ ┌──────────┐                                  │
│  │ 📚       │ │ 💳       │                                  │
│  │ Education│ │ Debt     │                                  │
│  │ Expenses │ │ Consolid │                                  │
│  └──────────┘ └──────────┘                                  │
│                                                               │
└──────────────────────────────────────────────────────────────┘
Grid: 4 columns desktop, 2 mobile
Card: Icon + Text
Hover: Slight scale and shadow
```

### Eligibility Tables
```
┌──────────────────────────────────────────────────────────────┐
│              Eligibility Criteria                             │
│              ───────────────────                              │
│                                                               │
│  ┌─ For Salaried Individuals ──────────────────────────┐    │
│  │                                                      │    │
│  │  Age              │ 21-65 years                     │    │
│  │  ─────────────────┼─────────────────────────────    │    │
│  │  Minimum Income   │ ₹25,000/month                   │    │
│  │  ─────────────────┼─────────────────────────────    │    │
│  │  Work Experience  │ 2+ years total                  │    │
│  │  ─────────────────┼─────────────────────────────    │    │
│  │  Credit Score     │ 650+ (750+ preferred)           │    │
│  │  ─────────────────┼─────────────────────────────    │    │
│  │  Employment       │ Stable job for 1+ year          │    │
│  │                                                      │    │
│  └──────────────────────────────────────────────────────┘    │
│                                                               │
│  ┌─ For Self-Employed ──────────────────────────────────┐   │
│  │ Similar table structure...                           │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
└──────────────────────────────────────────────────────────────┘
Tables: Bordered, striped rows
Typography: 14px body, 16px headings
Mobile: Responsive table or cards
```

### Documents Required
```
┌──────────────────────────────────────────────────────────────┐
│              Documents Required                               │
│              ──────────────────                               │
│                                                               │
│  Basic Documents (All Applicants)                            │
│  ┌────────────────────────────────────────────────────┐     │
│  │ ☑ PAN Card (Mandatory)                             │     │
│  │ ☑ Aadhaar Card (Identity & Address Proof)          │     │
│  │ ☑ Passport Size Photographs (2 recent)             │     │
│  │ ☑ Bank Statements (Last 6 months)                  │     │
│  └────────────────────────────────────────────────────┘     │
│                                                               │
│  Income Proof - For Salaried                                 │
│  ┌────────────────────────────────────────────────────┐     │
│  │ ☑ Last 3 months salary slips                       │     │
│  │ ☑ Form 16 (Latest year)                            │     │
│  │ ☑ Employment certificate                           │     │
│  └────────────────────────────────────────────────────┘     │
│                                                               │
│  Income Proof - For Self-Employed                            │
│  ┌────────────────────────────────────────────────────┐     │
│  │ ☑ ITR for last 2 years                             │     │
│  │ ☑ Business proof documents                         │     │
│  │ ☑ GST returns (if applicable)                      │     │
│  └────────────────────────────────────────────────────┘     │
│                                                               │
│        [Download Complete Document Checklist PDF]            │
│                                                               │
└──────────────────────────────────────────────────────────────┘
Checkboxes: Green when checked
Cards: Light background, rounded
Download: Button with PDF icon
```

### Interest Rates & Charges
```
┌──────────────────────────────────────────────────────────────┐
│              Interest Rates & Charges                         │
│              ────────────────────────                         │
│                                                               │
│  ⚠️ IMPORTANT DISCLOSURE                                     │
│  We are a DSA. Final rates at bank's discretion.             │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │                                                       │   │
│  │  Charge Type          │  Amount                      │   │
│  │  ─────────────────────┼──────────────────────────    │   │
│  │  Interest Rate        │  10.5% - 24% per annum*      │   │
│  │  ─────────────────────┼──────────────────────────    │   │
│  │  Processing Fee       │  Up to 3% + GST              │   │
│  │  ─────────────────────┼──────────────────────────    │   │
│  │  Prepayment Charges   │  2-5% of outstanding**       │   │
│  │  ─────────────────────┼──────────────────────────    │   │
│  │  Late Payment Fee     │  ₹500 - ₹1,500 per bounce    │   │
│  │  ─────────────────────┼──────────────────────────    │   │
│  │  Document Charges     │  ₹500 - ₹2,000 + GST        │   │
│  │                                                       │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
│  * Rates vary based on credit profile                        │
│  ** May not apply for certain loan products                  │
│                                                               │
└──────────────────────────────────────────────────────────────┘
Warning: Orange background box
Table: Clear borders, readable
Footnotes: Smaller font, asterisk references
```

### Embedded Calculator
```
┌──────────────────────────────────────────────────────────────┐
│              Calculate Your Personal Loan EMI                 │
│              ────────────────────────────────                 │
│                                                               │
│  [Full EMI Calculator Component - Same as Homepage]          │
│                                                               │
└──────────────────────────────────────────────────────────────┘
```

### Product-Specific FAQ
```
┌──────────────────────────────────────────────────────────────┐
│              Personal Loan FAQs                               │
│              ─────────────────                                │
│                                                               │
│  [Accordion FAQ Component]                                    │
│  Questions specific to personal loans:                        │
│  - Can I get a personal loan with 600 credit score?          │
│  - What is the maximum loan amount I can get?                │
│  - How quickly can I get the money?                          │
│  - Can I prepay my personal loan?                            │
│  ...etc                                                       │
│                                                               │
└──────────────────────────────────────────────────────────────┘
```

### Application CTA
```
┌──────────────────────────────────────────────────────────────┐
│                                                               │
│         Ready to Apply for Your Personal Loan?               │
│         ══════════════════════════════════════               │
│                                                               │
│     Get ₹50,000 to ₹40,00,000 in Just 24 Hours!             │
│                                                               │
│           ┌───────────────────────────────┐                  │
│           │  Apply for Personal Loan Now  │                  │
│           │       (Primary CTA)           │                  │
│           └───────────────────────────────┘                  │
│                                                               │
│           ┌───────────────────────────────┐                  │
│           │    Talk to Loan Expert        │                  │
│           │      (Secondary CTA)          │                  │
│           └───────────────────────────────┘                  │
│                                                               │
│              📞 Call: +91-9876543210                         │
│              💬 WhatsApp: Available                          │
│                                                               │
└──────────────────────────────────────────────────────────────┘
```

---

## 📊 CALCULATOR PAGE WIREFRAME

### Tabbed Interface
```
┌──────────────────────────────────────────────────────────────┐
│                                                               │
│            Loan Calculators & Tools                          │
│            ──────────────────────                             │
│      Plan Your Loan Journey with Confidence                   │
│                                                               │
│  ┌──────────┬──────────┬──────────┬──────────┐              │
│  │ EMI Calc │Eligibility│  Impact  │ Compare  │              │
│  │ ══════   │          │          │          │              │
│  └──────────┴──────────┴──────────┴──────────┘              │
│                                                               │
│  ┌─ Active Tab Content ─────────────────────────────────┐   │
│  │                                                       │   │
│  │  [Calculator Interface Based on Selected Tab]        │   │
│  │                                                       │   │
│  │  Left Side: Inputs (Sliders, Dropdowns)             │   │
│  │  Right Side: Results (Numbers, Charts, Tables)       │   │
│  │                                                       │   │
│  │  Bottom: [Save Results] [Download PDF] [Share]       │   │
│  │                                                       │   │
│  └───────────────────────────────────────────────────────┘   │
│                                                               │
└──────────────────────────────────────────────────────────────┘
Tabs: Horizontal, underline active
Content: Smooth transition between tabs
Results: Real-time update
Actions: Bottom action bar
```

---

## 📞 CONTACT PAGE WIREFRAME

### Contact Hero
```
┌──────────────────────────────────────────────────────────────┐
│              Let's Start Your Loan Journey                    │
│              ─────────────────────────────                    │
│       We're Here to Help You Every Step of the Way           │
│                                                               │
└──────────────────────────────────────────────────────────────┘
```

### Contact Methods Grid
```
┌──────────────────────────────────────────────────────────────┐
│  ┌────────────┐ ┌────────────┐ ┌────────────┐              │
│  │ 📞         │ │ ✉️         │ │ 💬         │              │
│  │ Call Us    │ │ Email Us   │ │ WhatsApp   │              │
│  │            │ │            │ │            │              │
│  │ +91-9876.. │ │ info@...   │ │ Chat Now   │              │
│  │ Mon-Sat    │ │ 24hr reply │ │ Instant    │              │
│  │ 9AM-6PM    │ │            │ │            │              │
│  └────────────┘ └────────────┘ └────────────┘              │
│                                                               │
│  ┌────────────┐ ┌────────────────────────────┐              │
│  │ 🏢         │ │ ⏰                          │              │
│  │ Visit Us   │ │ Business Hours             │              │
│  │            │ │                            │              │
│  │ 123 Anna   │ │ Mon-Fri: 9:00 AM - 6:00 PM │              │
│  │ Salai,     │ │ Saturday: 9:00 AM - 2:00 PM │              │
│  │ Chennai    │ │ Sunday: Closed             │              │
│  └────────────┘ └────────────────────────────┘              │
└──────────────────────────────────────────────────────────────┘
Grid: 3+2 layout
Cards: Icon + Text + CTA
Hover: Background color change
```

### Form + Map Split
```
┌──────────────────────────────────────────────────────────────┐
│  ┌─ Contact Form ───────┐  ┌─ Google Map ─────────────────┐│
│  │                       │  │                              ││
│  │ Send Us a Message     │  │ [Interactive Map]            ││
│  │                       │  │                              ││
│  │ [Name Input]          │  │  📍 Marker showing office    ││
│  │                       │  │     location                 ││
│  │ [Email Input]         │  │                              ││
│  │                       │  │  Get Directions →            ││
│  │ [Phone Input]         │  │                              ││
│  │                       │  │                              ││
│  │ [Loan Type Dropdown]  │  │                              ││
│  │                       │  │                              ││
│  │ [Message Textarea]    │  │                              ││
│  │                       │  │                              ││
│  │ [reCAPTCHA]           │  │                              ││
│  │                       │  │                              ││
│  │ [Send Message]        │  │                              ││
│  │                       │  │                              ││
│  └───────────────────────┘  └──────────────────────────────┘│
└──────────────────────────────────────────────────────────────┘
Layout: 50-50 desktop, stacked mobile
Form: White background, rounded
Map: Embedded Google Maps iframe
Height: 600px
```

---

## 🎨 COMPONENT LIBRARY

### Button Styles
```
Primary Button:
┌─────────────────────┐
│  Get Started Now →  │  Background: Blue #2563eb
└─────────────────────┘  Hover: Darker blue, lift effect
                         Height: 48px, Radius: 8px

Secondary Button:
┌─────────────────────┐
│  Learn More →       │  Background: White, Border: Blue
└─────────────────────┘  Hover: Light blue background
                         Height: 48px, Radius: 8px

Tertiary/Text Button:
  Talk to Expert →       Color: Blue, No background
                         Hover: Underline

Icon Button:
┌────┐
│ 📞 │                  Circle or square
└────┘                  Icon only, colored background
```

### Card Styles
```
Basic Card:
┌──────────────────────┐
│                      │
│  [Content]           │  Background: White
│                      │  Border: 1px light gray
│                      │  Radius: 12px
└──────────────────────┘  Shadow: Light (0 2px 4px)
                         Hover: Lift + stronger shadow

Feature Card:
┌──────────────────────┐
│  [Icon 48px]         │
│                      │
│  Heading Text        │  Icon: Colored, top
│  ════════════        │  Text: Centered
│                      │  Padding: 32px
│  Description text    │  Hover: Scale 1.02
│  continues here...   │
│                      │
└──────────────────────┘

Product Card:
┌──────────────────────┐
│  [Large Icon]        │
│                      │
│  Product Name        │  Icon/Image: Top 40%
│  ════════════        │  Details: Middle
│                      │  CTA: Bottom
│  • Feature 1         │  Hover: Shadow + lift
│  • Feature 2         │
│  • Feature 3         │
│                      │
│  [Apply Now →]       │
└──────────────────────┘
```

### Form Elements
```
Text Input:
┌──────────────────────────┐
│ Label                    │
│ ┌────────────────────┐   │
│ │ Input field        │   │  Height: 48px
│ └────────────────────┘   │  Border: 1px gray
│ Helper text              │  Focus: Blue border 2px
└──────────────────────────┘  Error: Red border + message

Select Dropdown:
┌──────────────────────────┐
│ Label                    │
│ ┌────────────────────┐▼  │  Height: 48px
│ │ Select option      │   │  Arrow icon right
│ └────────────────────┘   │  Focus: Blue border
└──────────────────────────┘

Slider:
┌──────────────────────────┐
│ Label              Value │
│ ━━━━━━●━━━━━━━━━━━━━━  │  Track: Light gray
│ Min            Max       │  Thumb: Blue circle 24px
└──────────────────────────┘  Active: Blue track fill

Checkbox/Radio:
☑ Option label              24px size
○ Option label              Blue when selected
                           Touch target: 44x44px
```

---

## 📐 SPACING & LAYOUT GRID

### Section Spacing
```
Desktop:
┌─────────────────────────────────────┐
│ ← 80px padding →                    │ Section padding
│                                     │
│        Content                      │
│                                     │
│ ← 80px padding →                    │
└─────────────────────────────────────┘
Gap between sections: 64px

Mobile:
┌────────────────────┐
│ ← 24px →           │ Section padding
│                    │
│   Content          │
│                    │
│ ← 24px →           │
└────────────────────┘
Gap between sections: 48px
```

### Grid Layout
```
12-Column Grid (Desktop):
│ 1 │ 2 │ 3 │ 4 │ 5 │ 6 │ 7 │ 8 │ 9 │10 │11 │12 │
├───┴───┴───┴───┴───┴───┼───┴───┴───┴───┴───┴───┤
│      6 columns        │      6 columns        │  50-50 split

├───┴───┴───┴───┼───┴───┴───┴───┼───┴───┴───┴───┤
│  4 columns    │  4 columns    │  4 columns    │  3-column

├───┴───┴───┴───┴───┴───┴───┴───┼───┴───┴───┴───┤
│         8 columns             │  4 columns    │  66-33 split
```

---

## 🎯 INTERACTION STATES

### Button States
```
Default:  [Blue background, white text]
Hover:    [Darker blue, slight lift, shadow]
Active:   [Even darker, pressed down effect]
Focus:    [Blue outline, 2px, offset]
Disabled: [Gray background, gray text, no pointer]
Loading:  [Spinner icon, disabled state]
```

### Link States
```
Default:  [Blue text, no underline]
Hover:    [Darker blue, underline]
Visited:  [Purple text]
Active:   [Darker blue]
Focus:    [Blue outline box]
```

### Card States
```
Default:  [White bg, light shadow]
Hover:    [Lift effect, stronger shadow, border color]
Active:   [Pressed state, different shadow]
Focus:    [Blue border/outline]
Selected: [Blue border, light blue background]
```

---

## 🎨 ANIMATION & TRANSITIONS

### Timing Functions
```
Fast:    150ms  (Buttons, small elements)
Normal:  250ms  (Cards, modals)
Slow:    350ms  (Page transitions, large elements)

Easing:
- ease-in-out  (Default for most)
- ease-out     (Entering elements)
- ease-in      (Exiting elements)
```

### Animation Types
```
Fade In:
  opacity: 0 → 1
  duration: 250ms

Slide Up:
  transform: translateY(20px) → 0
  opacity: 0 → 1
  duration: 350ms

Scale:
  transform: scale(0.95) → 1
  duration: 150ms

Lift:
  transform: translateY(0) → translateY(-4px)
  box-shadow: small → large
  duration: 200ms
```

---

## 📱 MOBILE-SPECIFIC ADAPTATIONS

### Mobile Navigation
```
┌────────────────────────┐
│ [Logo]        [☰ Menu] │ Sticky header, 64px
└────────────────────────┘

When menu open:
┌────────────────────────┐
│ [Logo]         [✕]     │
├────────────────────────┤
│                        │
│  Home                  │
│  Products    ▼         │
│    • Personal Loan     │
│    • Business Loan     │
│    • Home Loan         │
│    • LAP               │
│  Calculator            │
│  About                 │
│  Contact               │
│                        │
│  [Apply Now]           │
│  [Calculate EMI]       │
│                        │
│  📞 +91-9876543210     │
│                        │
└────────────────────────┘
Full screen overlay
Smooth slide animation
```

### Mobile Card Stacking
```
Desktop (3 columns):
┌─────┐ ┌─────┐ ┌─────┐
│  1  │ │  2  │ │  3  │
└─────┘ └─────┘ └─────┘

Mobile (1 column):
┌───────────────┐
│       1       │
├───────────────┤
│       2       │
├───────────────┤
│       3       │
└───────────────┘
```

### Floating Action Button (Mobile)
```
┌────────────────────────┐
│                        │
│                        │
│      Content           │
│                        │
│                    ┌───┐
│                    │📱 │ Fixed position
│                    │   │ Bottom right
│                    └───┘ 56x56px circle
│                        │ Blue background
└────────────────────────┘ WhatsApp or Call
```

---

## ✅ WIREFRAME CHECKLIST

### Every Page Must Have:
- [ ] Consistent header with navigation
- [ ] Clear page title and breadcrumb
- [ ] Primary CTA above the fold
- [ ] Secondary CTAs throughout
- [ ] Trust indicators (logos, badges)
- [ ] Social proof (testimonials, numbers)
- [ ] Clear information hierarchy
- [ ] Mobile-responsive layout
- [ ] Accessibility features
- [ ] Footer with essential links
- [ ] Contact information visible
- [ ] WhatsApp/Call buttons

### Every Form Must Have:
- [ ] Clear labels for all fields
- [ ] Required field indicators
- [ ] Helpful placeholder text
- [ ] Real-time validation
- [ ] Clear error messages
- [ ] Success confirmation
- [ ] Privacy assurance
- [ ] reCAPTCHA verification
- [ ] Submit button (clear text)
- [ ] Progress indicator (multi-step)

### Every Interactive Element:
- [ ] Hover state defined
- [ ] Focus state defined
- [ ] Active state defined
- [ ] Loading state (if applicable)
- [ ] Error state (if applicable)
- [ ] Disabled state (if applicable)
- [ ] Touch-friendly size (44x44px min)
- [ ] Clear affordance (looks clickable)

---

**Wireframe Document Status**: Complete
**Next Action**: Implement HTML/CSS/JS based on these specifications
**Design System**: Ready for development
**Responsive Breakpoints**: Defined and documented

*These wireframes serve as the visual blueprint for the entire website implementation.*
