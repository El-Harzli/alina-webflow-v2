# Luxury Real Estate Landing Page Components

## 🎨 Design System

Your landing page has been completely redesigned following your luxurious theme:

### Color Palette
- **Background**: `#f8f7f6` and `#efedeb` (refined off-whites)
- **Accent**: `#6d213c` (luxury burgundy)
- **Gold Tones**: `#d9c8a4`, `#cab08b`, `#bfa98a`
- **Text**: `#1a1a1a` (main), `#4a4a4a` (secondary), `#6a6a6a` (tertiary)

### Typography
- **Headings**: Manrope (bold, sophisticated)
- **Body**: Lato (clean, readable)

## 📦 All Components Created

Each section has **3 design variants** for you to choose from:

### 1. Featured Properties (3 variants)
- **Option 1**: Card stack with full details
- **Option 2**: Carousel with large images
- **Option 3**: Horizontal scroll cards

### 2. Trust & Social Proof (3 variants)
- **Option 1**: Testimonial cards with stats
- **Option 2**: Animated testimonial slider
- **Option 3**: Minimal review cards

### 3. Why Choose Us (3 variants)
- **Option 1**: Icon cards with descriptions
- **Option 2**: Horizontal layout with badges
- **Option 3**: Grid of key points

### 4. How It Works (3 variants)
- **Option 1**: Step cards with connecting lines
- **Option 2**: Numbered process cards
- **Option 3**: Simple step list

### 5. Location Highlights (3 variants)
- **Option 1**: Image cards with overlay text
- **Option 2**: Stats-based location list
- **Option 3**: Grid of location badges

### 6. Stats & Achievements (3 variants)
- **Option 1**: 2x2 grid of stat cards
- **Option 2**: Horizontal stat bars
- **Option 3**: Minimal stat cards

### 7. FAQ (3 variants)
- **Option 1**: Accordion with animations
- **Option 2**: Simple expandable cards
- **Option 3**: Question list

### 8. Final CTA (3 variants)
- **Option 1**: Full gradient with dual buttons
- **Option 2**: Contained card CTA
- **Option 3**: White card with border

### 9. Footer (1 variant)
- Complete footer with contact info and social links

## 🔄 How to Switch Between Views

### View All Variants (Demo Mode)
To see ALL design options with labels:

```bash
# In src/components/App.tsx, import from backup:
cp src/components/App.backup.tsx src/components/App.tsx
```

This shows every variant stacked vertically with section labels.

### View Your Selected Variants (Production Mode)
The current `src/components/App.tsx` shows one variant per section.

**To change which variant is shown:**

1. Open `src/components/App.tsx`
2. Find the section you want to change
3. Comment out the current variant and uncomment your preferred one:

```tsx
{/* FEATURED PROPERTIES SECTION - Choose one option */}
<FeaturedPropertiesOption1 />
{/* <FeaturedPropertiesOption2 /> */}
{/* <FeaturedPropertiesOption3 /> */}
```

Change to:

```tsx
{/* FEATURED PROPERTIES SECTION - Choose one option */}
{/* <FeaturedPropertiesOption1 /> */}
{/* <FeaturedPropertiesOption2 /> */}
<FeaturedPropertiesOption3 />  {/* Now using Option 3 */}
```

## 🎯 Design Principles Used

All components follow your established design language:

✅ **Rounded corners** (16-28px for luxury feel)  
✅ **Subtle shadows** and **borders** with gold tones  
✅ **Gradient backgrounds** (primary-500 to primary-600)  
✅ **Motion animations** using Framer Motion  
✅ **Mobile-first** responsive design  
✅ **Consistent spacing** using your wrapper utility  
✅ **Burgundy accent** for CTAs and highlights  
✅ **Gold accents** for icons and decorative elements  

## 📱 All Components Are Mobile-Only

Every component is designed specifically for mobile screens (320px-480px) following your original Hero and Services designs.

## 🚀 Quick Start

```bash
# Development
npm run dev

# Build
npm run build

# Preview production build
npm run preview
```

## 🎨 Customization Tips

### Change Colors
All colors are defined in `src/styles/global.css` in the `@theme` block.

### Adjust Spacing
The `.wrapper` utility provides consistent horizontal padding. Modify in `src/styles/global.css`.

### Update Content
Each component file contains its own content arrays. Open any component file and modify the data:

```tsx
const properties = [
  {
    title: "Your Property",
    price: "€850,000",
    // ... etc
  }
];
```

## 📋 Component File Structure

```
src/components/
├── FeaturedPropertiesOption1.tsx
├── FeaturedPropertiesOption2.tsx
├── FeaturedPropertiesOption3.tsx
├── TrustProofOption1.tsx
├── TrustProofOption2.tsx
├── TrustProofOption3.tsx
├── WhyChooseUsOption1.tsx
├── WhyChooseUsOption2.tsx
├── WhyChooseUsOption3.tsx
├── HowItWorksOption1.tsx
├── HowItWorksOption2.tsx
├── HowItWorksOption3.tsx
├── LocationHighlightsOption1.tsx
├── LocationHighlightsOption2.tsx
├── LocationHighlightsOption3.tsx
├── StatsAchievementsOption1.tsx
├── StatsAchievementsOption2.tsx
├── StatsAchievementsOption3.tsx
├── FAQOption1.tsx
├── FAQOption2.tsx
├── FAQOption3.tsx
├── FinalCTAOption1.tsx
├── FinalCTAOption2.tsx
├── FinalCTAOption3.tsx
├── Footer.tsx
├── App.tsx (production - shows selected variants)
└── App.backup.tsx (demo - shows all variants)
```

## 💡 Notes

- All components use the same luxury theme
- All animations are optimized for performance
- Images use Unsplash placeholders (replace with your own)
- Icons from `react-icons/io5` (already installed)
- All components are TypeScript-ready

Enjoy your luxurious landing page! 🏠✨
