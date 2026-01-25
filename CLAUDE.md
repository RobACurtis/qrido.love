# QR Generator - Wedding QR Code Creator

## Project Overview
QRIDO is a beautiful wedding-focused QR code generator that allows couples to create elegant, customizable QR codes for their special day. The app generates clean QR codes with optional icons and custom colors in a polaroid-style format.

## Tech Stack
- **Framework**: Next.js 14 with TypeScript
- **Styling**: TailwindCSS with custom design system
- **QR Generation**: `qrcode` library for canvas-based QR code creation
- **Icons**: Lucide React + React Icons (Font Awesome)
- **Fonts**: Google Fonts (DM Sans, Playfair Display, Dancing Script)
- **Email Service**: Resend API for contact forms and email subscriptions

## Key Features
- **Custom QR Code Generation**: Text/URL input with canvas rendering
- **Color Customization**: 10 wedding-themed color options (Gold, Navy, Burgundy, etc.)
- **Icon Overlays**: Religious and wedding-themed icons (Heart, Cross, Church, etc.)
- **Clean Design**: Removed polaroid effect for simple, clean QR codes
- **Responsive Layout**: Mobile-first design with wider desktop layout
- **Download Functionality**: PNG export with proper filename
- **Email Marketing**: Contact form and email signup with Resend integration
- **Contact System**: Dedicated contact page with form submissions

## Project Structure
```
/components
  /ui - Base UI components (Button, etc.)
  color-picker.tsx - Color selection interface
  icon-picker.tsx - Icon selection grid
  qr-code-preview.tsx - QR display and download
  qr-text-input.tsx - Text/URL input field
  use-qr-generator.tsx - Core QR generation logic
  header.tsx - Site navigation with heart.png logo
  footer.tsx - Site footer with links
  hero-section.tsx - Landing page hero
  email-signup-popup.tsx - Modal email subscription form
  email-signup-section.tsx - Bottom-of-page email signup
  contact-form.tsx - Contact form component
/app
  layout.tsx - Root layout with fonts and metadata
  page.tsx - Home page with email popup
  /generate - QR generator page
  /contact - Contact page with form
  /api
    /add-email - Email subscription endpoint
    /send-email - Contact form email endpoint
```

## Development Commands
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Type checking
npm run typecheck

# Linting
npm run lint
```

## Key Implementation Details

### QR Code Generation
- Uses HTML5 Canvas for rendering
- Generates clean QR codes without polaroid borders
- Supports icon overlays with white circular backgrounds
- 300px default size with 2px margin

### Color System
- 10 predefined wedding colors with hex values
- Colors applied to QR code dark pixels
- Light pixels always white (#FFFFFF)

### Icon System
- 14 icons including religious symbols and wedding themes
- SVG-based icons converted to images for canvas overlay
- Centered placement with 30px radius white background

### UI/UX Improvements
- All clickable elements have cursor-pointer
- Download button always visible but disabled when no QR code
- Wider layout (max-w-7xl) for better generate button positioning
- Reduced spacing between form elements

### Assets
- `heart.png` - Main logo/favicon (QR code with heart icon)
- `heart-white.png` - Alternative white version
- All icons use Lucide React or React Icons libraries

## Email Integration
### Resend Setup
- **API Key**: Set `RESEND_API_KEY` in `.env.local`
- **Sender Email**: Set `SENDER_EMAIL=noreply@website.qrido.love` (must be verified domain)
- **Receiver Email**: Set `RECEIVER_EMAIL=rob@surfcode.lol` (where contact forms are sent)

### Email Features
- **Popup Subscription**: Shows after 5 seconds on first visit, uses localStorage to prevent re-showing
- **Contact Form**: Full form with name, email, message validation and error handling
- **Section Signup**: Bottom-of-page email signup on all pages
- **Theme Integration**: All email components use site's accent color instead of pink

### API Endpoints
- `POST /api/add-email` - Adds email to Resend audience for subscriptions
- `POST /api/send-email` - Sends contact form messages via Resend

## Recent Changes
- Added comprehensive email marketing system with Resend integration
- Created contact page with form submission functionality
- Added email signup popup with localStorage persistence
- Added email signup sections to all pages
- Updated all pink colors to match site's neutral theme with accent color
- Removed Features link from navigation
- Added Contact link to header and footer navigation
- Removed text label functionality and polaroid effect
- Simplified QR generation to clean, icon-only output
- Added comprehensive cursor-pointer styling
- Updated favicon and header logo to use heart.png
- Improved layout spacing and responsiveness