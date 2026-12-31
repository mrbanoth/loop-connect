# Loop Social
Original social discovery concept, built with Next.js App Router, React, Three.js, GSAP and local mock data.

## Run
```sh
npm install
npm run dev
```
Production static export: `npm run build`, deploy the `out/` directory.

## Structure
- `app/`: landing page, interactive creator feed, global styles
- `components/PhoneScene.js`: procedural 3D phones and responsive animated fallback
- `data/mockData.js`: creator profiles, interests, categories, features
- `public/assets/`: original generated creator portrait photography
- `public/fonts/`: licensed local fonts

All social activity is demonstrative and uses browser localStorage. Demo onboarding does not create an account or transmit personal data.

## Expanded mock experience
- 12 creator profiles, 24 seeded posts with comments, and 8 communities are declared in `data/mockData.js`.
- Explore includes all interest categories, Following, and Saved filters.
- The Feed supports topics, following, community and saved filters, posting, likes, saves, and comments.
- Communities can be joined or left; View posts opens the filtered feed.
- Demo interactions persist in browser localStorage. No real account, network submission, or backend is created.
