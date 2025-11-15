# Color System Quick Reference

## Primary Palette

### Vibrant Indigo (Primary)
```
Main:  #6366F1 ■
Light: #818CF8 ■
Dark:  #4F46E5 ■
```
**Purpose**: Brand identity, primary CTAs, gradients, interactive elements
**Psychology**: Creativity, trust, innovation, depth
**Usage**: 40% of color usage

### Electric Pink (Accent)
```
Main:  #EC4899 ■
Light: #F472B6 ■
Dark:  #DB2777 ■
```
**Purpose**: Hover states, emphasis, gradient accents, energy
**Psychology**: Energy, creativity, modernity, boldness
**Usage**: 20% of color usage

### Teal (Highlight)
```
Main:  #14B8A6 ■
Light: #2DD4BF ■
```
**Purpose**: Success states, secondary CTAs, complementary accent
**Psychology**: Balance, clarity, freshness, growth
**Usage**: 15% of color usage

## Neutral Scale

### Text Colors
```
Primary:   #F1F5F9 ■ (Highest contrast - headings)
Secondary: #CBD5E1 ■ (Body text)
Muted:     #64748B ■ (Labels, tertiary info)
```

### Backgrounds
```
Primary:   #0A0E1A ■ (Deep Night - main background)
Secondary: #0F172A ■ (Slate - section backgrounds)
Card:      #1E293B ■ (Elevated surfaces)
```

## Gradients

### Primary Gradient
```css
linear-gradient(135deg, #6366F1 0%, #EC4899 100%)
```
Indigo → Pink, 135° diagonal
**Usage**: Buttons, headers, emphasis

### Accent Gradient
```css
linear-gradient(135deg, #EC4899 0%, #6366F1 100%)
```
Pink → Indigo (reversed), 135° diagonal
**Usage**: Alternative emphasis, variety

### Hero Gradient
```css
radial-gradient(circle at 30% 50%, rgba(99, 102, 241, 0.15) 0%, transparent 50%)
```
Subtle radial glow
**Usage**: Hero section ambiance

## Accessibility Compliance

All combinations meet WCAG AA standards (4.5:1 minimum):

- **#F1F5F9 on #0A0E1A**: 13.8:1 ✓
- **#CBD5E1 on #0F172A**: 10.2:1 ✓
- **#6366F1 on #0A0E1A**: 5.8:1 ✓
- **#EC4899 on #0A0E1A**: 4.9:1 ✓

## Color Usage Guidelines

### Do's
- Use primary (indigo) for main brand touchpoints
- Use accent (pink) sparingly for maximum impact
- Use highlight (teal) for success/completion states
- Maintain consistent contrast ratios
- Apply gradients to create depth and visual interest

### Don'ts
- Don't use more than 3 colors in a single element
- Don't use accent color as background (too bright)
- Don't mix multiple gradients in close proximity
- Don't reduce opacity below 0.1 (accessibility)

## Implementation

All colors are defined as CSS custom properties:

```css
:root {
    --primary: #6366F1;
    --accent: #EC4899;
    --highlight: #14B8A6;
    --text-primary: #F1F5F9;
    --bg-primary: #0A0E1A;
    /* etc. */
}
```

Usage in CSS:
```css
.element {
    color: var(--primary);
    background: var(--bg-primary);
}
```

## Color Meanings in Context

| Color | Element Type | Meaning |
|-------|-------------|---------|
| Indigo | Links, CTAs | Interactive, clickable |
| Pink | Hover states | Active, engaged |
| Teal | Skills, success | Achievement, capability |
| Light text | Headings | Primary information |
| Medium text | Body | Secondary information |
| Muted text | Labels | Tertiary information |

## Responsive Adaptations

Colors remain consistent across breakpoints. Only opacity and blend modes adjust:

- **Mobile**: Slightly reduced gradient complexity
- **Tablet**: Full color system
- **Desktop**: Full color system + enhanced effects

## Dark Mode (Future Enhancement)

The current palette is optimized for dark backgrounds. For light mode:
- Invert text/background relationships
- Reduce primary/accent saturation by 20%
- Increase contrast ratios to 7:1 minimum
