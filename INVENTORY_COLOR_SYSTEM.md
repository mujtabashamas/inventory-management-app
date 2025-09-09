# INVENTORY UI Color System

## Brand Colors

### Primary Colors
- **Primary Dark Blue**: `#1E3A5F`
  - Usage: Brand anchor, primary buttons, headers
  - CSS Class: `.bg-primary-blue`, `.text-primary-blue`, `.border-primary-blue`

- **Secondary Blue**: `#2C4A7A`
  - Usage: Hover states, secondary buttons, cards
  - CSS Class: `.bg-secondary-blue`, `.text-secondary-blue`, `.border-secondary-blue`

- **Teal Accent**: `#008C8C`
  - Usage: Links, highlights, active states
  - CSS Class: `.bg-teal-accent`, `.text-teal-accent`, `.border-teal-accent`

- **Safety Yellow (Muted)**: `#F7C948`
  - Usage: Alerts, warning highlights, KPIs
  - CSS Class: `.bg-safety-yellow`, `.text-safety-yellow`, `.border-safety-yellow`

### Neutral Colors
- **Charcoal Gray**: `#333333`
  - Usage: Main text color
  - CSS Class: `.text-charcoal`

- **Light Gray**: `#E6E6E6`
  - Usage: Backgrounds, borders, neutral cards
  - CSS Class: `.bg-light-gray`, `.border-light-gray`

## Backgrounds / Containers

- **Page Background**: `#F9FAFB` (soft off-white)
  - CSS Class: `.bg-page`

- **Primary Container / Card**: White `#FFFFFF` with subtle shadow
  - CSS Class: `.bg-container-primary`

- **Secondary Container**: Light Gray `#E6E6E6` (for sections or muted areas)
  - CSS Class: `.bg-container-secondary`

- **Navigation Sidebar / Header**: Dark Blue `#1E3A5F` with white text
  - CSS Class: `.bg-nav`

## Text Colors

- **Primary Text**: Charcoal Gray `#333333` (high readability)
  - CSS Class: `.text-charcoal`

- **Secondary Text**: Industrial Gray `#7A7A7A` (subtext, labels)
  - CSS Class: `.text-secondary-gray`

- **Inverse Text** (on Dark Blue/Teal): White `#FFFFFF`
  - CSS Class: `.text-white`

- **Link Text**: Teal `#008C8C` (hover → lighter teal `#00B2B2`)
  - CSS Class: `.text-teal-accent`, `.hover:text-teal-light`

## Buttons

### Primary Button
- **Background**: Dark Blue `#1E3A5F`
- **Text**: White
- **Hover**: Secondary Blue `#2C4A7A`
- **CSS Class**: `.btn-primary`

### Secondary Button
- **Background**: White
- **Border**: Dark Blue
- **Text**: Dark Blue
- **Hover**: Dark Blue background + White text
- **CSS Class**: `.btn-secondary`

### Accent Button / CTA
- **Background**: Teal `#008C8C`
- **Text**: White
- **Hover**: Lighter teal `#00AFAF`
- **CSS Class**: `.btn-accent`

### Warning Button
- **Background**: Safety Yellow `#F7C948`
- **Text**: Charcoal
- **CSS Class**: `.btn-warning`

## States & Alerts

### Success
- **Color**: Teal `#008C8C`
- **Background**: `#E0F7F7`
- **Text**: `#004D4D`
- **CSS Classes**: `.bg-success`, `.bg-success-light`, `.text-success`, `.text-success-dark`

### Warning
- **Color**: Safety Yellow `#F7C948`
- **Background**: `#FFF6DA`
- **Text**: `#7A6000`
- **CSS Classes**: `.bg-warning`, `.bg-warning-light`, `.text-warning`, `.text-warning-dark`

### Error
- **Color**: Red `#E63946`
- **Background**: `#FDEDEE`
- **Text**: `#8C1C1C`
- **CSS Classes**: `.bg-error`, `.bg-error-light`, `.text-error`, `.text-error-dark`

### Info
- **Color**: Secondary Blue `#2C4A7A`
- **Background**: `#E6F0FA`
- **Text**: `#1E3A5F`
- **CSS Classes**: `.bg-info`, `.bg-info-light`, `.text-info`, `.text-info-dark`

## Charts / Analytics

- **Primary Line/Bar**: Dark Blue `#1E3A5F`
- **Secondary Line/Bar**: Teal `#008C8C`
- **Highlight / KPI marker**: Safety Yellow `#F7C948`
- **Background gridlines**: Light Gray `#E6E6E6`

## Usage Guidelines

### Do's
✅ Use Primary Dark Blue for main navigation and primary actions
✅ Use Teal for interactive elements like links and highlights
✅ Use Safety Yellow sparingly for important alerts and KPIs
✅ Maintain high contrast ratios for accessibility
✅ Use white backgrounds for main content areas
✅ Use Secondary Gray for less important text and labels

### Don'ts
❌ Don't use bright or neon colors that clash with the industrial theme
❌ Don't use Primary Dark Blue for body text (too dark)
❌ Don't overuse Safety Yellow (should be reserved for important elements)
❌ Don't use generic gray colors instead of the specified Industrial Gray
❌ Don't mix other blue tones with the specified Primary and Secondary Blues

## Implementation Notes

- All colors are defined in `src/app/globals.css` as CSS custom properties and utility classes
- Colors are designed for professional industrial/manufacturing contexts
- The palette ensures accessibility compliance with WCAG 2.1 AA standards
- Color combinations tested for colorblind accessibility

## Quick Reference

| Element Type | Primary Color | Hover/Active | Background |
|-------------|---------------|--------------|------------|
| Navigation | Dark Blue #1E3A5F | Safety Yellow #F7C948 | Dark Blue #1E3A5F |
| Primary Buttons | White text | Secondary Blue #2C4A7A | Dark Blue #1E3A5F |
| Links | Teal #008C8C | Light Teal #00B2B2 | Transparent |
| Cards/Containers | Charcoal #333333 | - | White #FFFFFF |
| Alerts | Varies by type | - | Light backgrounds |
| Body Text | Charcoal #333333 | - | Page #F9FAFB |
| Secondary Text | Industrial Gray #7A7A7A | - | - |

---

*Last updated: September 2025*
*INVENTORY Inventory Management System*
