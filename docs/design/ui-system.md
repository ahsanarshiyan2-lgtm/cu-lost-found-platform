# UI System and Figma-Equivalent Design Spec

## Visual direction

- Product tone: trustworthy, quick, student-friendly, and operationally serious.
- Visual inspirations: OLX-style listing density, Facebook Marketplace card clarity, university-portal information structure.
- Palette:
  - Primary teal: `#0F766E`
  - Accent orange: `#F97316`
  - Surface light: `#F4EFE6`
  - Surface dark: `#101A1C`
- Typography:
  - Display: `"Avenir Next", "Trebuchet MS", "Segoe UI", sans-serif`
  - Body: `"Manrope", "Avenir Next", "Segoe UI", sans-serif`

## Core screens

1. Marketing landing page
   - Hero with campus trust messaging
   - Success metrics
   - Preview of AI-matched listing cards

2. Authentication
   - Email/password login
   - CU email registration
   - OTP verification panel

3. User dashboard
   - Active reports
   - Unread notifications
   - Potential matches
   - Quick action shortcuts

4. Report item
   - Lost/found selector
   - Item details
   - Image URL upload placeholder
   - Map-enabled campus location selector
   - AI suggestion CTA

5. Matches
   - Confidence percentage
   - Match explanation
   - Score breakdown

6. Secure chat
   - Masked content
   - Escalate to admin state

7. Admin console
   - Pending reports
   - Claims under review
   - Hotspot analytics

## Components

- Glass card
- Listing card
- Match confidence bar
- Pill tags for category/status/type
- Analytics KPI tile
- Theme toggle
- Secure chat bubble

## Interaction notes

- Light and dark themes are supported.
- Mobile uses rounded surfaces and strong primary CTA buttons.
- Web uses wider content rails with side navigation.
- Hindi support is planned through shared content dictionaries and locale-based formatting.
