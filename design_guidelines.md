# Mortgage Calculator Design Guidelines

## Architecture Decisions

### Authentication
**No authentication required.** This is a utility-focused calculator tool where all calculations are performed client-side with no data persistence or user accounts needed.

### Navigation Architecture
**Single-Page Application (SPA)** with anchor-link navigation:
- Fixed header with logo/title and "Export PDF" + "Print" action buttons
- Smooth-scroll navigation to main sections:
  - Calculator Form (hero section)
  - Payment Breakdown (visual results)
  - Amortization Schedule (chart & table)
- Footer with disclaimer text about calculation accuracy

## Screen Specifications

### Main Calculator Page

**Header Section:**
- Fixed navigation bar (white background, subtle bottom border)
- Left: Application title "Mortgage Calculator Pro"
- Right: Action buttons group
  - "Download PDF" button (primary style)
  - "Print" button (secondary style)
- Height: 64px

**Hero/Calculator Form Section:**
- Background: Blue gradient (light to dark, top to bottom)
- White card container with form inputs (max-width: 1200px, centered)
- Layout: Two-column grid on desktop, single-column on mobile/tablet
- Input groups:
  - **Column 1:** Home Price, Down Payment ($ and %), Loan Term (years dropdown)
  - **Column 2:** Interest Rate (%), Property Tax ($/year), HOI ($/year), PMI ($/month)
- All inputs have:
  - Clear labels above input field
  - Currency/percentage prefix/suffix indicators
  - Real-time validation and formatting
  - Tooltip icons for explanations (hover/click)
- Calculate button at bottom (full-width on mobile, right-aligned on desktop)
- Form card elevation: soft shadow (0 4px 16px rgba(0,0,0,0.08))

**Results Summary Card:**
- Positioned immediately below form
- Prominent display of monthly payment (large, bold typography)
- Secondary metrics in grid: Total Interest, Total Payment, Loan Amount
- Each metric has label + value styling
- Background: white with subtle border
- Spacing: 32px vertical margin from form

**Payment Breakdown Section:**
- Two-column layout (chart left, breakdown right)
- **Donut Chart (Left):**
  - Interactive segments for P&I, Tax, Insurance, PMI
  - Hover shows exact dollar amount
  - Center displays total monthly payment
  - Color scheme: Blues (#2563eb, #3b82f6), greens (#10b981), orange (#f59e0b)
- **Breakdown List (Right):**
  - Itemized list with colored indicators matching chart
  - Each row: Component name, monthly amount, percentage of total
  - Clean typography hierarchy

**Amortization Visualization Section:**
- **Line Chart:**
  - X-axis: Years (0 to loan term)
  - Y-axis: Remaining balance ($)
  - Smooth line showing balance reduction
  - Grid lines for readability
  - Tooltip on hover showing exact year/balance
  - Chart height: 400px desktop, 300px mobile
- **Summary Stats Row (below chart):**
  - Total Interest Paid
  - Total Amount Paid
  - Payoff Date
  - Displayed in horizontal card layout

**Footer Section:**
- Disclaimer text about estimates
- Link to terms/privacy (placeholder)
- Copyright notice
- Background: light gray (#f9fafb)
- Padding: 48px vertical

## Design System

### Color Palette
**Primary Colors:**
- Primary Blue: `#2563eb` (buttons, links, primary chart segment)
- Primary Blue Hover: `#1d4ed8`
- Light Blue: `#eff6ff` (backgrounds, highlights)

**Gradient:**
- Hero gradient: `linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)`

**Semantic Colors:**
- Success/Green: `#10b981` (positive metrics)
- Warning/Orange: `#f59e0b` (PMI, cautionary info)
- Gray Scale: `#f9fafb` (backgrounds), `#e5e7eb` (borders), `#6b7280` (secondary text), `#1f2937` (primary text)

**Chart Colors (in order):**
1. Principal & Interest: `#2563eb`
2. Property Tax: `#3b82f6`
3. Insurance: `#10b981`
4. PMI: `#f59e0b`

### Typography
**Font Family:**
- Primary: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`

**Scale:**
- H1 (Page Title): 32px / 700 weight / `#1f2937`
- H2 (Section Headers): 24px / 600 weight / `#1f2937`
- H3 (Card Titles): 18px / 600 weight / `#1f2937`
- Monthly Payment Display: 48px / 700 weight / `#2563eb`
- Body Text: 16px / 400 weight / `#6b7280`
- Labels: 14px / 500 weight / `#6b7280`
- Small Text: 12px / 400 weight / `#9ca3af`

### Visual Design

**Cards & Containers:**
- Border radius: 12px for cards, 8px for inputs
- Card shadow: `0 4px 16px rgba(0, 0, 0, 0.08)`
- Hover shadow (interactive): `0 6px 20px rgba(0, 0, 0, 0.12)`
- Border: 1px solid `#e5e7eb` (when not using shadow)

**Input Fields:**
- Height: 48px
- Border: 1px solid `#e5e7eb`
- Border radius: 8px
- Focus state: 2px border `#2563eb`, subtle blue glow
- Background: white
- Prefix/suffix in muted gray inside input

**Buttons:**
- Primary: Background `#2563eb`, white text, 12px padding vertical, 24px horizontal
- Primary hover: `#1d4ed8` background, subtle lift with shadow
- Secondary: Background white, `#2563eb` border/text
- Border radius: 8px
- Font weight: 500
- Transition: all 0.2s ease

**Charts:**
- Stroke width: 2px (line charts)
- Segment gap: 2px (donut chart)
- Grid lines: `#e5e7eb`, 1px
- Axis labels: 12px, `#6b7280`

**Spacing Scale:**
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- 2xl: 48px

### Responsive Breakpoints
- Mobile: < 768px (single column, full-width cards)
- Tablet: 768px - 1024px (adjusted chart sizes)
- Desktop: > 1024px (full two-column layouts)

### Interaction Design
- All transitions: 200ms ease-in-out
- Hover states on all clickable elements
- Input fields show focus ring
- Chart segments highlight on hover with cursor change
- Smooth scroll behavior for anchor navigation
- Loading state during PDF generation (spinner overlay)

### Accessibility
- Minimum contrast ratio: 4.5:1 for text
- Form labels properly associated with inputs
- Keyboard navigation supported throughout
- ARIA labels on charts and interactive elements
- Focus visible indicators
- Alt text for any icon-only buttons

### PDF Export Styling
- Clean white background
- Company logo/title at top
- Input summary table
- Payment breakdown in tabular format
- Simplified chart representation
- Footer with generation date
- Print-optimized margins and page breaks