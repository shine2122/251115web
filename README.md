# Creative Designer Portfolio

A bold, modern portfolio website showcasing sophisticated visual design and interactive elements.

## Design System Documentation

### Color Palette

The color system is designed to be memorable, bold, and reflect a creative professional's brand:

#### Primary Colors
- **Vibrant Indigo** (`#6366F1`) - Commands attention, represents creativity and innovation
  - Light variant: `#818CF8`
  - Dark variant: `#4F46E5`
  - **Usage**: Primary brand color, CTAs, interactive elements, gradients

#### Accent Colors
- **Electric Pink** (`#EC4899`) - Energetic highlight for interactive elements
  - Light variant: `#F472B6`
  - Dark variant: `#DB2777`
  - **Usage**: Hover states, highlights, gradient accents, call-to-action emphasis

#### Highlight/Success
- **Teal** (`#14B8A6`) - Fresh, modern complement
  - Light variant: `#2DD4BF`
  - **Usage**: Success states, secondary CTAs, skill indicators

#### Neutral Scale
- **Text Primary**: `#F1F5F9` - High contrast for headings and important text
- **Text Secondary**: `#CBD5E1` - Body text and secondary information
- **Text Muted**: `#64748B` - Tertiary information, labels

#### Backgrounds
- **Deep Night** (`#0A0E1A`) - Primary background for dramatic contrast
- **Slate** (`#0F172A`) - Secondary background for section separation
- **Card** (`#1E293B`) - Elevated surfaces and cards

### Custom Cursor Design

The custom cursor system features:

1. **Dual-Layer Architecture**
   - Outer ring (40px) - Visual boundary that transforms based on context
   - Inner trail (8px) - Follows with physics-based easing for depth

2. **Context-Aware Transformations**
   - **Link State**: Expands to 60px with electric pink accent
   - **Button State**: Grows to 80px with teal border and thicker stroke
   - **View State**: Becomes 100px dashed circle for project cards
   - **Skill/Social States**: Custom variations for different interactions

3. **Animation Approach**
   - GPU-accelerated transforms (translateX/Y) for 60fps performance
   - Smooth easing (15% for cursor, 8% for trail) using requestAnimationFrame
   - Mix-blend-mode: difference for universal visibility
   - Respects prefers-reduced-motion for accessibility

4. **Performance Optimizations**
   - Only initializes on fine-pointer devices (not touch)
   - Uses transform instead of top/left for hardware acceleration
   - Efficient event delegation for cursor state management

### Visual Design Decisions

#### Typography
- Font stack: System fonts for optimal performance
- Scale: Fluid typography using clamp() for responsive sizing
- Weights: 500-900 for hierarchy (regular, semibold, bold, black)

#### Spacing System
- Based on powers of 0.5rem (0.5, 1, 2, 4, 6)
- Ensures consistent rhythm throughout the design
- Variables: `--space-xs` through `--space-xl`

#### Project Thumbnails
- **SVG-based abstract compositions** for zero loading time
- **Gradient backgrounds** color-coded by project type
- **Geometric patterns** suggesting design sophistication
- **Hover effects**:
  - 3D perspective tilt for depth
  - Scale + translateY for elevation
  - Gradient overlay reveal with dark backdrop
  - Animated "View Project" label slides up

#### Animations
- **Duration**: 200-600ms depending on complexity
- **Easing**: Custom cubic-bezier curves for natural movement
- **GPU Acceleration**: transform and opacity only
- **Infinite animations**: Subtle (pulse, rotate, float) for visual interest
- **Hover transitions**: Immediate feedback (200-300ms)

### SVG Graphics

All graphics are inline SVG for:
- Instant loading (no HTTP requests)
- CSS styling and animation capabilities
- Perfect scaling at any resolution
- Small file size

Key SVG elements:
- **Hero shape**: Animated geometric composition with gradient fills
- **Logo**: Simple checkmark in circle representing completion/quality
- **Social icons**: Stroke-based for consistency
- **Project thumbnails**: Abstract compositions with gradient fills

### Accessibility Features

- **WCAG AA Compliant**: 4.5:1 contrast ratio for all text
- **Keyboard Navigation**: Focus states on all interactive elements
- **Screen Readers**: Semantic HTML and ARIA labels
- **Motion Preferences**: Respects prefers-reduced-motion
- **Skip Links**: Keyboard navigation shortcut to main content
- **Touch Support**: Custom cursor disabled on touch devices

### Performance Optimization

- **Critical CSS**: Above-the-fold styles inlined
- **GPU Acceleration**: transform and opacity for animations
- **Intersection Observer**: Lazy animations on scroll
- **RequestAnimationFrame**: Smooth cursor tracking
- **Minimal Dependencies**: Zero external libraries (vanilla JS)
- **File Sizes**:
  - HTML: ~12KB
  - CSS: ~20KB
  - JS: ~8KB
  - Total: ~40KB (uncompressed)

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

## File Structure

```
my-project/
├── index.html      # Main HTML structure
├── style.css       # Complete style system
├── script.js       # Interactive behaviors
└── README.md       # This file
```

## Usage

Simply open `index.html` in a modern web browser. No build process required.

## Customization

### Changing Colors

All colors are defined as CSS custom properties in `:root`. Modify these to match your brand:

```css
:root {
    --primary: #6366F1;    /* Change to your brand color */
    --accent: #EC4899;     /* Change to your accent */
    --highlight: #14B8A6;  /* Change to your highlight */
}
```

### Adjusting Cursor

Modify cursor behavior in `script.js`:

```javascript
const CURSOR_EASE = 0.15;  // Lower = smoother, higher = more responsive
const TRAIL_EASE = 0.08;   // Trail follow speed
```

### Project Thumbnails

SVG thumbnails can be customized by:
1. Modifying gradient colors in `<defs>`
2. Adjusting shapes and positions
3. Changing opacity values for different visual weights

## Credits

Designed and developed as a demonstration of modern web design techniques.

---

**Color Psychology Behind the Palette:**
- Indigo: Trust, depth, professionalism
- Pink: Energy, creativity, innovation
- Teal: Balance, clarity, modernity
- Dark backgrounds: Focus, sophistication, drama
