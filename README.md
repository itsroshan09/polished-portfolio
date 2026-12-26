# Roshan Patil · Developer portfolio

[Open the portfolio](https://itsroshan09.github.io/polished-portfolio/)

A responsive React and TypeScript portfolio for my Java backend and full-stack work. The design takes inspiration from Mayur Patil’s portfolio. The interactive examples show how a database row changes across a merge and how an incident moves through an investigation.

## Development

Use Node.js 22.12+ or Node 24 and npm.

```sh
npm ci
npm run dev
```

Edit the page in `src/main.tsx` and the styles in `src/style.css`. The stack includes Tailwind CSS, GSAP and Framer Motion. Reduced-motion preferences disable the continuous animations. All static media and fonts are served locally.

## Publishing

Run `npm run build` to type-check and compile into `dist/`. Inspect it with `npm run preview`. Run `npm run pages` to rebuild and refresh the tracked root index and generated assets. Commit those outputs alongside the source. GitHub Pages publishes the root of main using relative links. No custom workflow is needed.

## Data and images

- DBVerse figures are from the team’s December 26, 2026 engineering report. Benchmark timings describe isolated synthetic workloads.
- [DevOpsHub](https://github.com/itsroshan09/DevOpsHub) test totals refer to the targeted backend and frontend suites. The preview shows its public sign-in page.
- The [DisasterVision AI](https://github.com/itsroshan09/disastervision) screenshot comes from the project repository.
- The sample database records and incident are illustrative. The activity chart uses a snapshot of the [GitHub contribution calendar](https://github.com/users/itsroshan09/contributions). Update `src/contributions.json` with dated daily counts and the date label in the Activity component when refreshing.
- Experience panels use illustrative Unsplash photography of [Earth](https://images.unsplash.com/photo-1446776811953-b23d57bd21aa), [a meeting](https://images.unsplash.com/photo-1521737711867-e3b97375f902), [code](https://images.unsplash.com/photo-1515879218367-8466d910aaa4), [servers](https://images.unsplash.com/photo-1558494949-ef010cbdcc31) and [a workspace](https://images.unsplash.com/photo-1497215728101-856f4ea42174).
- Inter and Space Grotesk ship with their respective font licenses.
