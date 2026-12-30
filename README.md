# Joshua Marion Henry — Portfolio

Personal portfolio covering AI/ML engineering, data engineering and cybersecurity work.

**Live site**: https://joshuahenry.lovable.app

## Stack

- Vite, React 18, TypeScript
- Tailwind CSS with shadcn/ui components
- React Router, framer-motion

## Pages

Home, About, Projects, Internship, Cybersecurity, AI Systems, Certifications, Contact. Page content lives in `src/pages/`.

## Development

Requires Node.js and npm.

```sh
npm install
npm run dev      # dev server on http://localhost:8080
npm run build    # production build in dist/
npm run lint
npm test
```

The project was scaffolded with [Lovable](https://lovable.dev) and still syncs with it: pushes to `main` appear in the Lovable editor.

## Deploying to GitHub Pages

The `main` branch is deployed automatically to GitHub Pages by `.github/workflows/deploy.yml`.
In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.
After the workflow completes, the portfolio will be available at
https://jomaxsoec.github.io/joshuahenry-main/.
