# QR Generator - Wedding QR Code Creator

## Project Overview
QRIDO is a beautiful wedding-focused QR code generator that allows couples to create elegant, customizable QR codes for their special day. The app generates clean QR codes with optional icons and custom colors. Users can create accounts to save and manage their QR codes, and create photo buckets for guests to upload wedding photos.

## Tech Stack
- **Framework**: Next.js 14 with TypeScript
- **Styling**: TailwindCSS with custom design system
- **QR Generation**: `qr-code-styling` library for canvas-based QR code creation
- **Icons**: Lucide React + React Icons (Font Awesome)
- **Fonts**: Google Fonts (DM Sans, Playfair Display, Dancing Script)
- **Authentication**: Firebase Auth (Email/Password + Google Sign-In)
- **Database**: Firebase Firestore (user profiles, saved QR codes, photo buckets)
- **Storage**: Firebase Storage (photo uploads)
- **Payments**: Stripe (one-time payments for paid bucket tiers)
- **Email Service**: Resend API for contact forms and email subscriptions

## Key Features
- **Custom QR Code Generation**: Text/URL input with canvas rendering
- **Color Customization**: 10 wedding-themed color options (Gold, Navy, Burgundy, etc.)
- **Icon Overlays**: Religious and wedding-themed icons (Heart, Cross, Church, etc.)
- **User Authentication**: Email/password and Google sign-in
- **User Profiles**: Name, email, optional wedding date
- **Saved QR Codes**: Save, view, edit, and download QR configurations
- **Photo Buckets**: Create buckets for guests to upload photos via QR code
- **Paid Bucket Tiers**: Free, Starter ($15), Standard ($30), Premium ($60)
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
  /profile - User profile with saved QR codes and buckets
  /generate - Public QR generator page
  /contact - Contact page with form
  /privacy - Privacy policy
  /about - About page
  /buckets
    /new - Create new bucket (with tier selection)
    /new/success - Payment success page for new buckets
    /[bucketId] - Bucket detail page (photos, QR code, upgrade)
    /[bucketId]/success - Payment success page for upgrades
  /upload/[bucketId] - Public photo upload page (for guests)
  /api
    /add-email - Email subscription endpoint
    /send-email - Contact form email endpoint
    /bucket-checkout - Creates Stripe checkout session for paid tiers
    /bucket-status - Polls for payment/bucket status
    /bucket-info/[bucketId] - Public bucket info (for upload page)
    /webhooks/stripe - Stripe webhook handler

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
  tier-selector.tsx - Paid tier selection grid
  upgrade-modal.tsx - Modal for upgrading free buckets

/lib
  firebase.ts - Firebase client SDK initialization
  firebase-admin.ts - Firebase Admin SDK (server-side operations)
  auth-context.tsx - Auth context provider
  saved-qr.ts - Firestore operations for saved QR codes
  bucket.ts - Firestore operations for photo buckets
  bucket-tiers.ts - Tier definitions and pricing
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
# Firebase (Client)
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

# Firebase Admin (Server - for webhooks)
FIREBASE_SERVICE_ACCOUNT_KEY=  # Full JSON string from service account

# Resend (Email)
RESEND_API_KEY=
SENDER_EMAIL=noreply@website.qrido.love
RECEIVER_EMAIL=rob@surfcode.lol

# Stripe
STRIPE_SECRET_KEY=
STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=  # From Stripe CLI or Dashboard

# Stripe Price IDs (optional - uses dynamic pricing if not set)
STRIPE_PRICE_STARTER=
STRIPE_PRICE_STANDARD=
STRIPE_PRICE_PREMIUM=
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

      match /buckets/{bucketId} {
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

/users/{userId}/buckets/{bucketId}
  - name: string
  - tier: "free" | "starter" | "standard" | "premium"
  - photoLimit: number (100, 500, 1000, or 3000)
  - expiryDate: string (ISO date)
  - createdAt: string (ISO date)
  - qrStyle: { styleId, colorName, colorHex, iconId }
  - stripeSessionId?: string (for paid tiers)
  - paymentStatus?: "pending" | "completed"
  - paidAt?: string (ISO date)
```

---

## Photo Buckets Feature

### Overview
Photo buckets allow users to create a QR code that guests scan to upload photos. Photos are stored in Firebase Storage under `buckets/{bucketId}/`.

### Tier System
| Tier | Photos | Expiry | Price |
|------|--------|--------|-------|
| Free | 100 | 90 days | $0 |
| Starter | 500 | 1 year | $15 |
| Standard | 1,000 | 1 year | $30 |
| Premium | 3,000 | 1 year | $60 |

### User Flows

**Creating a Free Bucket:**
1. User enters bucket name → selects Free tier
2. Bucket created immediately in Firestore
3. Redirected to bucket detail page

**Creating a Paid Bucket:**
1. User enters bucket name → selects paid tier
2. Redirected to Stripe Checkout
3. On payment success → Stripe webhook creates bucket
4. Success page polls for bucket → redirects to detail page

**Upgrading a Free Bucket:**
1. User clicks "Upgrade" on bucket detail page
2. Modal shows paid tier options
3. Selecting tier → Stripe Checkout
4. Webhook updates bucket with new tier/limits

### Why Webhooks?
Stripe webhooks ensure reliability. If user pays but closes browser before success page loads, the webhook still creates/updates the bucket. Without webhooks, payment could succeed but bucket creation fail.

### Key Files
- `/lib/bucket-tiers.ts` - Tier definitions
- `/lib/bucket.ts` - Firestore CRUD operations
- `/lib/firebase-admin.ts` - Server-side Firebase (for webhooks)
- `/app/api/bucket-checkout/route.ts` - Creates Stripe session
- `/app/api/webhooks/stripe/route.ts` - Handles payment completion
- `/components/tier-selector.tsx` - Tier selection UI

---

## Testing Paid Buckets Locally

### Step 1: Get Firebase Service Account Key

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project → Project Settings → Service Accounts
3. Click "Generate new private key"
4. Download the JSON file
5. Copy the entire JSON and add to `.env.local`:
   ```
   FIREBASE_SERVICE_ACCOUNT_KEY='{"type":"service_account","project_id":"qrido-cfdf0",...}'
   ```

### Step 2: Install Stripe CLI

```bash
brew install stripe/stripe-cli/stripe
```

### Step 3: Authenticate Stripe CLI

```bash
stripe login
```
This opens a browser to authenticate.

### Step 4: Forward Webhooks to Localhost

In a separate terminal:
```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

Copy the webhook signing secret (starts with `whsec_`) and add to `.env.local`:
```
STRIPE_WEBHOOK_SECRET=whsec_xxxxx
```

### Step 5: Start Dev Server

```bash
npm run dev
```

### Step 6: Test the Flows

**Test Card Numbers:**
- Success: `4242 4242 4242 4242`
- Decline: `4000 0000 0000 0002`
- Any future expiry, any CVC

**Test Checklist:**
| Test | Steps | Expected |
|------|-------|----------|
| Free bucket | Create bucket → Select Free | Bucket created, 100 photos, 90 days |
| Paid bucket | Create bucket → Select Starter → Pay | Stripe checkout → Success page → Bucket with 500 photos, 1 year |
| Cancel payment | Select paid tier → Cancel on Stripe | Returns to /buckets/new, no bucket created |
| Upgrade bucket | View free bucket → Upgrade → Select tier → Pay | Bucket updated to new tier |
| Photo limit | Upload to bucket until limit reached | "Limit reached" message on upload page |
| Expired bucket | (manually set past expiry in Firestore) | "Bucket expired" message on upload page |

### Troubleshooting

**Webhook not receiving events:**
- Check Stripe CLI is running (`stripe listen --forward-to ...`)
- Check STRIPE_WEBHOOK_SECRET matches CLI output
- Check terminal for webhook errors

**Firebase Admin errors:**
- Verify FIREBASE_SERVICE_ACCOUNT_KEY is valid JSON
- Ensure it's a single line (no newlines in the env var)
- Check Firebase Console for correct project ID

**Payment succeeds but bucket not created:**
- Check webhook terminal for errors
- Verify Firebase Admin SDK can write to Firestore
- Check Firestore rules allow server-side writes

---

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
- **Added Photo Buckets feature** - guests upload photos via QR code
- **Added Paid Bucket Tiers** - Starter ($15), Standard ($30), Premium ($60)
- **Added Stripe integration** - checkout sessions and webhooks
- **Added Firebase Admin SDK** - server-side Firestore writes
- **Added photo limit enforcement** - upload blocked when limit reached
- **Added bucket expiry handling** - expired buckets reject uploads
