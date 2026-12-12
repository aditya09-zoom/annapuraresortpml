# Design System — Annapurna Resort by PML

## Exact CSS Variables (`src/app/globals.css`)
```css
:root {
  --navy: #12364A;
  --teal: #347F7A;
  --white: #FFFDF9;
  --card: #FFFFFF;
  --sand: #F5EBDD;
  --sand-border: #E5D6C0;
  --coral: #D97852;
  --jagannath-red: #9E2B25;
  --slate: #53636A;
}
```

## Colour Usage Rules — Premium Coastal Heritage
- Primary Navy (`#12364A`): Navbar text (scrolled), headings, footer, primary body text, shadow base tints.
- Coastal Teal (`#347F7A`): Links, icons, secondary outline buttons (`.btn-secondary-teal`), hover states.
- Ivory White (`#FFFDF9`): Primary page background (`--white`) and light text on dark surfaces.
- Pure White Card Surface (`#FFFFFF`): Card and panel surfaces (`--card`) paired with subtle sand-colored borders (`--sand-border`).
- Warm Sand (`#F5EBDD`): Alternate section backgrounds and subtle highlight panels.
- Sand Border (`#E5D6C0`): Subtle card borders and section dividers.
- Terracotta Coral (`#D97852`): Primary booking & enquiry CTA buttons (`.btn-primary`) with Deep Navy (`#12364A`) text.
- Jagannath Red (`#9E2B25`): Direct booking banner background (`.btn-red-banner` uses crisp white background with Jagannath Red text).
- Slate Grey (`#53636A`): Secondary body text and descriptions.
- Image Overlay: `rgba(18, 54, 74, 0.8)` only on inner PageHero photography.

## Typography
- Headings: `Cormorant Garamond` (weights `500`, `600`) via `next/font/google` (`--font-cormorant`) with responsive `clamp()` sizing (`h1`: `clamp(2.35rem, 4.6vw, 4rem)`, `h2`: `clamp(1.9rem, 3.4vw, 2.85rem)`, `h3`: `clamp(1.35rem, 2vw, 1.75rem)`).
- Body: `Inter` (weights `400`, `500`, `600`) via `next/font/google` (`--font-inter`).

## Button & Card Standards
- Buttons: `6px` border radius, `14px 28px` padding, `600` font weight, `translateY(-2px)` hover lift with soft shadow, subtle `scale(0.98)` tap state, and visible `:focus-visible` outline (`2px solid var(--coral)`).
- Cards (`.resort-card`, `.resort-panel`): Pure white background (`#FFFFFF`), `1px solid var(--sand-border)` (`#E5D6C0`), `18px` border radius, 3-layer soft shadows tinted with `--navy` (`rgba(18, 54, 74, ...)`), `0.4s` hover lift (`translateY(-7px)` inside `@media (hover: hover)`), subtle Coastal Teal & Sand border glow, and `1.05` inner image zoom.
- Large image containers & dialogs: `12px–14px` border radius; category tags use `4px` border radius.
- Section Alignment: Every major section uses a center-aligned `SectionHeading` and a horizontally centered CTA button below its content.

## Responsive Breakpoints & Animation Standards
- Tailwind default breakpoints: `sm` (640px), `md` (768px), `lg` (1024px), `xl` (1280px).
- All animations (`MotionPrimitives.tsx`: `Reveal`, `StaggerContainer`, `StaggerItem`, `HeroSequence`, plus CSS `.hero-ken-burns`, `.faq-details` disclosure transitions, and `@starting-style` `<dialog>` transitions) respect `prefers-reduced-motion` and use `viewport={{ once: true, amount: 0.12 }}`.
