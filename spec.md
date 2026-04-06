# JP Edits — Jainish Panchasara Anime Editor Portfolio

## Current State
Brand new project. No existing application files.

## Requested Changes (Diff)

### Add
- Hero section with 3D/animated intro, name, tagline, and showreel CTA
- Portfolio/work section with sample anime edit categories
- Pricing section with three tiers: Simple ($5), Standard ($10), Pro ($15)
- Contact section with name, project type, message form fields
- Navbar with logo "JP EDITS", links, and CTA button
- Footer with logo, links, social icons, copyright
- Contact info: phone 6359606424, email jainishpanchasara@gmail.com
- Backend contact form submission storage (name, project type, message, timestamp)
- Backend: fetch all submissions (admin use)

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Generate Motoko backend with contact form submission and retrieval APIs
2. Build React frontend:
   - Dark cyber-neon theme (deep purple/midnight background, electric violet + cyan accents)
   - Three.js / React Three Fiber 3D floating particles and animated hero
   - Glassmorphism pricing cards with neon border glow
   - Animated section transitions
   - Fully responsive layout
   - Wired contact form to backend canister
