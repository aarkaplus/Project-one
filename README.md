# Mohamed Osman Mudey — Frontend Developer Portfolio

A responsive personal portfolio built with **HTML5, CSS3, JavaScript ES6+, React.js and Vite**.

## Features
- Responsive layout for desktop, tablet and mobile
- Dark / light theme toggle
- Mobile navigation menu
- About, skills, projects, process and contact sections
- Contact form interaction (frontend demonstration)
- Project cards for Kafei Spot, SomTechStore and CommerceOS
- Lucide icons

## Run locally
1. Install Node.js (LTS).
2. Extract this ZIP and open the project folder in VS Code.
3. Open VS Code Terminal and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed in the terminal (usually `http://localhost:5173`).

## Before publishing
- Replace the sample GitHub, LinkedIn and email links with your real profiles.
- Add real project URLs when your projects are deployed.
- The contact form is a frontend demo only. Connect a backend or email service to receive messages.
- Add a real CV PDF and update the hero section if you want a CV download button.

## Build for production

```bash
npm run build
npm run preview
```


## Standalone project websites
When the portfolio is running with `npm run dev`, each project opens as its own website in a new tab:
- Kafei Spot: `/projects/kafei-spot/index.html`
- SomTechStore: `/projects/somtechstore/index.html`
- CommerceOS: `/projects/commerceos/index.html`

These are separate frontend demo websites served from the portfolio's `public/projects` folder. SomTechStore cart is a demo; checkout is not connected to payments. CommerceOS uses sample data and is not connected to a live database or store.

## React-powered standalone projects

All three portfolio projects are now independent React applications with their own HTML entry point, React `main.jsx`, component-based `App.jsx`, and plain CSS stylesheet. They are included as Vite multi-page entries, so the root install and dev server run the portfolio and all three projects together.

- Portfolio: `/`
- Kafei Spot React app: `/projects/kafei-spot/`
- SomTechStore React app: `/projects/somtechstore/`
- CommerceOS React app: `/projects/commerceos/`

Run once from the project root:
```bash
npm install
npm run dev
```
Then use each portfolio card's **Open live project** link. For a production build, run `npm run build`.

Note: SomTechStore checkout is a frontend demo and is not connected to a payment provider or backend. CommerceOS uses sample data; it has no live database or Shopify integration. Dashboard edits are temporary in browser state.
