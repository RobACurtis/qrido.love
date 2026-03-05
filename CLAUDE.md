# QR Generator - Wedding QR Code Creator

## Project Overview
QRIDO is a beautiful wedding-focused QR code generator that allows couples to create elegant, customizable QR codes for their special day. The app generates clean QR codes with optional icons and custom colors. Users can create accounts to save and manage their QR codes.

## Tech Stack
- **Framework**: Next.js 14 with TypeScript
- **Styling**: TailwindCSS with custom design system
- **QR Generation**: `qr-code-styling` library for canvas-based QR code creation
- **Icons**: Lucide React + React Icons (Font Awesome)
- **Fonts**: Google Fonts (DM Sans, Playfair Display, Dancing Script)
- **Authentication**: Firebase Auth (Email/Password + Google Sign-In)
- **Database**: Firebase Firestore (user profiles, saved QR codes)
- **Email Service**: Resend API for contact forms and email subscriptions

## Key Features
- **Custom QR Code Generation**: Text/URL input with canvas rendering
- **Color Customization**: 10 wedding-themed color options (Gold, Navy, Burgundy, etc.)
- **Icon Overlays**: Religious and wedding-themed icons (Heart, Cross, Church, etc.)
- **User Authentication**: Email/password and Google sign-in
- **User Profiles**: Name, email, optional wedding date
- **Saved QR Codes**: Save, view, edit, and download QR configurations
- **Password Reset**: Email-based password reset flow
- **Responsive Layout**: Mobile-first design with wider desktop layout
- **Download Functionality**: PNG export with proper filename
- **Email Marketing**: Contact form and email signup with Resend integration

## Project Structure
```
/app
  layout.tsx - Root layout with AuthProvider
  page.tsx - Home page with QR generator
  /login - Login/signup page with forgot password
  /profile - User profile with saved QR codes
  /generate - Public QR generator page
  /contact - Contact page with form
  /privacy - Privacy policy
  /about - About page
  /api
    /add-email - Email subscription endpoint
    /send-email - Contact form email endpoint

/components
  /ui - Base UI components (Button, etc.)
  header.tsx - Site navigation (auth-aware)
  footer.tsx - Site footer with links
  qr-generator.tsx - Main QR generator component
  qr-thumbnail.tsx - Small QR preview for saved codes
  color-picker.tsx - Color selection interface
  icon-picker.tsx - Icon selection grid
  qr-code-preview.tsx - QR display and download
  qr-text-input.tsx - Text/URL input fields
  qr-style-selector.tsx - QR style options
  use-qr-generator.tsx - Core QR generation hook
  contact-form.tsx - Contact form component
  email-signup-popup.tsx - Modal email subscription
  email-signup-section.tsx - Bottom-of-page email signup

/lib
  firebase.ts - Firebase app initialization
  auth-context.tsx - Auth context provider (signIn, signUp, signOut, resetPassword)
  saved-qr.ts - Firestore operations for saved QR codes
  download-qr.ts - Direct download utility for saved QRs
  analytics.ts - Analytics tracking
  utils.ts - Utility functions
```

## Development Commands
```bash
npm install     # Install dependencies
npm run dev     # Run development server
npm run build   # Build for production
npm run lint    # Linting
```

## Environment Variables
```bash
# Firebase
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

# Resend (Email)
RESEND_API_KEY=
SENDER_EMAIL=noreply@website.qrido.love
RECEIVER_EMAIL=rob@surfcode.lol

# Stripe
STRIPE_SECRET_KEY=
STRIPE_PUBLISHABLE_KEY=
```

## Firebase Setup

### Authentication
- Enable Email/Password provider in Firebase Console
- Enable Google provider (add authorized domains)
- Password reset emails handled automatically by Firebase

### Firestore Database
Security rules:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;

      match /qrcodes/{qrId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
    }
  }
}
```

### Data Structure
```
/users/{userId}
  - firstName: string
  - lastName: string
  - email: string
  - weddingDate: string | null
  - createdAt: string (ISO date)

/users/{userId}/qrcodes/{qrId}
  - name: string
  - qrType: string (url, phone, email, wifi, text)
  - inputData: object (QR content data)
  - styleId: string
  - colorName: string
  - colorHex: string
  - iconId: string | null
  - createdAt: string (ISO date)
```

## Key Implementation Details

### Authentication Flow
- AuthProvider wraps app in layout.tsx
- useAuth hook provides: user, loading, signIn, signUp, signInWithGoogle, signOut, resetPassword
- Login page handles sign in, sign up, and forgot password
- Protected routes redirect to /login if not authenticated
- After login, users redirect to /profile

### QR Code Generation
- Uses qr-code-styling library with canvas rendering
- Supports 5 QR types: URL, Phone, Email, WiFi, Text
- 5 style presets (Classic, Rounded, Dots, Classy, Elegant)
- 10 wedding-themed colors
- 14 icon options including religious symbols
- 300px output size with 10px margin

### Saved QR Codes
- Save button appears after generating when logged in
- Saves QR configuration (not the image) to Firestore
- Profile page displays saved QRs with thumbnails
- Actions: Download, Edit (load into generator), Delete
- QR thumbnails generated on-the-fly using qr-code-styling

### Header Behavior
- Logged out: Log in, Get Started buttons
- Logged in: Profile link, Log out button
- Mobile: Hamburger menu with same options

## Recent Changes
- Added Firebase Authentication (Email/Password + Google)
- Added user registration with name and wedding date
- Created profile page with saved QR codes
- Implemented save/load/delete QR code functionality
- Added QR thumbnail previews for saved codes
- Added direct download for saved QR codes
- Added password reset flow
- Updated privacy policy for Firebase/data collection
- Added privacy policy agreement to signup
- Improved error messages for auth (user-friendly)
- Removed Create QR button from header when logged in
- Login redirects to profile page
