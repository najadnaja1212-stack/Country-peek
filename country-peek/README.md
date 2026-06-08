# CountryPeek

CountryPeek is a small React + Vite app to search and view information about countries using the REST Countries API. This repository contains the finished project for the Part 6 — polish and deployment assignment.

Live demo: (add your deployed URL here)

Screenshot / Demo
 - Add a screenshot or link to a short demo video showing the app in use.

Tech stack
 - React 18
 - Vite
 - React Router
 - REST Countries API (https://restcountries.com)

Running locally

1. Install dependencies

```bash
npm install
```

2. Run the dev server

```bash
npm run dev
```

3. Build for production

```bash
npm run build
```

4. Preview the production build locally

```bash
npm run preview
```

Accessibility, responsiveness and edge cases
 - Inputs and interactive controls include `aria-label` and `role` attributes for screen readers.
 - Keyboard focus styles are added for interactive elements.
 - The UI adapts to small screens with media queries.
 - Searches with only spaces are ignored and will not trigger requests.
 - Countries with missing optional fields gracefully show `N/A`.
 - Invalid country URLs show a friendly message and a link back to the home page.

Favourites
 - You can save countries to Favourites. Favourites persist to `localStorage` and are available on the Favourites page.

Deployment notes (SPA routing)
 - This app uses client-side routing with React Router. When deploying to static hosts (GitHub Pages, Netlify, Vercel), configure an SPA redirect so direct deep links (for example `/country/IND`) route to `index.html` and let React Router handle the path. Without this, the host may return a 404 for client-side routes.

What I changed
 - Improved accessibility (aria-labels, roles, focus-visible)
 - Added responsive CSS and mobile-friendly layouts
 - Implemented favourites persistence using `localStorage`
 - Added handling for invalid country routes and better empty-state messages
 - Updated README with usage and deployment notes

Pull request
 - Branch: `part-6/polish-deploy`
 - Create a PR from that branch to `main` and include the deployment URL and video walkthrough in the PR description.

